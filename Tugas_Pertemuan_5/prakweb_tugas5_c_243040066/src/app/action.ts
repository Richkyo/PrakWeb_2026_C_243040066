'use server'

import { prisma } from '../lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getLabItems(keyword?: string) {
    const trimmed = keyword?.trim()

    return await prisma.labItem.findMany({
        where: trimmed
            ? {
                name: {
                    contains: trimmed,
                    mode: 'insensitive',
                },
            }
            : undefined,
        orderBy: {
            updatedAt: 'desc',
        },
    })
}

export async function createLabItem(formData: FormData) {
    const name = String(formData.get('name') ?? '').trim()
    const quantityRaw = Number(formData.get('quantity') ?? 0)
    const quantity = Number.isNaN(quantityRaw) || quantityRaw < 0 ? 0 : Math.floor(quantityRaw)

    if (!name) return

    await prisma.labItem.create({
        data: {
            name,
            quantity,
            isAvailable: quantity > 0,
        },
    })

    revalidatePath('/')
}

export async function updateItemQuantity(id: number, delta: number) {
    const item = await prisma.labItem.findUnique({ where: { id } })
    if (!item) return

    const nextQuantity = Math.max(0, item.quantity + delta)

    await prisma.labItem.update({
        where: { id },
        data: {
            quantity: nextQuantity,
            isAvailable: nextQuantity > 0,
        },
    })

    revalidatePath('/')
}

export async function toggleItemAvailability(id: number, currentStatus: boolean) {
    await prisma.labItem.update({
        where: { id },
        data: {
            isAvailable: !currentStatus,
        },
    })

    revalidatePath('/')
}

export async function deleteLabItem(id: number) {
    await prisma.labItem.delete({
        where: { id },
    })

    revalidatePath('/')
}
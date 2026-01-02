'use server';

import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

// Helper to ensure admin
async function checkAdmin() {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        throw new Error('Unauthorized');
    }
}

export async function createProduct(prevState, formData) {
    await checkAdmin();
    await dbConnect();

    const name = formData.get('name');
    const price = parseFloat(formData.get('price'));
    const description = formData.get('description');
    const category = formData.get('category');
    const stock = parseInt(formData.get('stock'));
    const images = formData.get('images').split(',').map(url => url.trim()).filter(Boolean); // Simple CSV for URLs

    // Basic Slug generation
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();

    try {
        await Product.create({
            name,
            price,
            description,
            category,
            stock,
            images,
            slug,
            sizes: ["S", "M", "L", "XL", "XXL"], // Default sizes for now
            colors: ["Standard"], // Default
        });
    } catch (error) {
        console.error(error);
        return { message: 'Failed to create product' };
    }

    revalidatePath('/admin/products');
    revalidatePath('/shop');
    redirect('/admin/products');
}

export async function updateProduct(id, prevState, formData) {
    await checkAdmin();
    await dbConnect();

    const name = formData.get('name');
    const price = parseFloat(formData.get('price'));
    const description = formData.get('description');
    const category = formData.get('category');
    const stock = parseInt(formData.get('stock'));
    const images = formData.get('images').split(',').map(url => url.trim()).filter(Boolean);

    try {
        await Product.findByIdAndUpdate(id, {
            name,
            price,
            description,
            category,
            stock,
            images,
        });
    } catch (error) {
        console.error(error);
        return { message: 'Failed to update product' };
    }

    revalidatePath('/admin/products');
    revalidatePath('/shop');
    redirect('/admin/products');
}

export async function deleteProduct(id) {
    await checkAdmin();
    await dbConnect();

    try {
        await Product.findByIdAndDelete(id);
        revalidatePath('/admin/products');
        revalidatePath('/shop');
    } catch (error) {
        console.error(error);
        throw new Error('Failed to delete product');
    }
}

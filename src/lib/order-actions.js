'use server';

import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import nodemailer from 'nodemailer';
import { redirect } from 'next/navigation';

export async function placeOrder(cartData, prevState, formData) {
    if (!cartData || cartData.length === 0) {
        return { message: "Cart is empty" };
    }

    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const street = formData.get('street');
    const city = formData.get('city');
    const state = formData.get('state');

    const amount = cartData.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    await dbConnect();

    try {
        // Create Order
        const order = await Order.create({
            guestInfo: { name, email, phone },
            orderItems: cartData.map(item => ({
                product: item.productId, // We assume product ID is passed
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                size: item.size,
                color: item.color,
                image: item.image
            })),
            shippingAddress: { street, city, state, zip: '0000', country: 'Nigeria' },
            totalAmount: amount,
            status: 'Pending'
        });

        // Send Email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER, // e.g., omololaasooke@gmail.com
                pass: process.env.EMAIL_PASS
            }
        });

        const itemsList = cartData.map(i => `${i.name} (${i.size}, ${i.color}) x${i.quantity} - N${i.price}`).join('\n');

        // Admin Notification
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: 'omololaasooke@gmail.com',
            subject: `New Order #${order._id.toString().slice(-6)} from ${name}`,
            text: `
New Order Received!

Customer: ${name}
Email: ${email}
Phone: ${phone}
Address: ${street}, ${city}, ${state}

Items:
${itemsList}

Total: N${amount}

Date: ${new Date().toLocaleString()}
            `
        });

        // User Confirmation
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: `Order Confirmation - Omolola Aso Oke`,
            text: `
Thank you for your order, ${name}!

We have received your order #${order._id.toString().slice(-6)} and are processing it.

Items:
${itemsList}

Total: N${amount}

We will contact you regarding delivery.
            `
        });

    } catch (error) {
        console.error("Order error:", error);
        return { message: "Failed to place order. Please try again." };
        // In reality, we might save order but fail email, which is fine, we shouldn't fail the user flow entirely if order is saved.
    }

    redirect(`/checkout/success`);
}

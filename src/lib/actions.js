'use server';

import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function signup(prevState, formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');

    if (!name || !email || !password) {
        return { message: 'All fields are required' };
    }

    await dbConnect();

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return { message: 'User already exists' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        // Create Session
        const session = await encrypt({ id: user._id, email: user.email, role: user.role, name: user.name });
        const cookieStore = await cookies();
        cookieStore.set('session', session, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            path: '/',
        });

    } catch (error) {
        console.error('Signup error:', error);
        return { message: 'Something went wrong.' };
    }

    redirect('/');
}

export async function loginAction(prevState, formData) {
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email || !password) {
        return { message: "Please provide email and password" };
    }

    await dbConnect();

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return { message: "Invalid credentials" };
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return { message: "Invalid credentials" };
        }

        const session = await encrypt({ id: user._id, email: user.email, role: user.role, name: user.name });
        const cookieStore = await cookies();
        cookieStore.set('session', session, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            path: '/',
        });
    } catch (error) {
        console.error(error);
        return { message: "Something went wrong" };
    }

    redirect('/');
}

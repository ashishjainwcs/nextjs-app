import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { User } from '@/models/users';
import { dbConnect } from '@/lib/mongoDB';


export async function POST(request) {


    try {
        await dbConnect();  
        const { email, password } = await request.json();

        console.log("email/password", email, password);

        const user = await User.findOne({ email });

        console.log("USER response :::" + user);

        if (!user || user.password !== password) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const token = 'ecomm_login_token';

        const cookieStore = await cookies();
        cookieStore.set('user_login_cookie', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24,
            sameSite: 'strict',
        });

        return NextResponse.json({ message: 'Login successful', user: user });
    } catch (error) {
        console.error('Login error:', error.message);

        return NextResponse.json({ error: 'Login failed' }, { status: 500 });
    }
}
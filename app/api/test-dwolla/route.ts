import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
    const key = process.env.DWOLLA_KEY
    const secret = process.env.DWOLLA_SECRET
    const env = process.env.DWOLLA_ENV
    const baseUrl = process.env.DWOLLA_BASE_URL

    if (!key || !secret || !env) {
        return NextResponse.json({
            status: 'error',
            message: 'Dwolla credentials not configured',
            connected: false,
        }, { status: 200 })
    }

    try {
        const { Client } = await import('dwolla-v2')
        const dwollaClient = new Client({
            key,
            secret,
            environment: env as 'sandbox' | 'production',
        })

        // Try to get root — lightweight API ping
        const res = await dwollaClient.get('/')
        const connected = res.status === 200

        return NextResponse.json({
            status: 'success',
            connected,
            environment: env,
            baseUrl,
            message: connected ? 'Dwolla sandbox connected ✅' : 'Connection failed',
            timestamp: new Date().toISOString(),
        })
    } catch (err: any) {
        return NextResponse.json({
            status: 'error',
            connected: false,
            environment: env,
            message: err?.message ?? 'Dwolla connection failed',
            timestamp: new Date().toISOString(),
        })
    }
}

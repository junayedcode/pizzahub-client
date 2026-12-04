
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

import { stripe } from '../../../lib/stripe'

export async function POST() {
  try {
    const headersList = await headers()

    const origin =
      headersList.get('origin') ||
      process.env.NEXT_PUBLIC_APP_URL ||
      'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: 'price_1UizkKCJGv9Sq3hq7Kk4rihX',
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      integration_identifier: '{{INTEGRATION_ID}}',
    })

    const checkoutUrl = session.url

    if (typeof checkoutUrl !== 'string') {
      throw new Error('Stripe Checkout URL not found')
    }

    return NextResponse.redirect(checkoutUrl, 303)
  } catch (err) {
    const error =
      err instanceof Error ? err : new Error(String(err))

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

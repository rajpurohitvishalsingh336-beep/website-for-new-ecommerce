import { NextResponse } from 'next/server'

// Default password if not set in environment
const DEFAULT_ADMIN_PASSWORD = 'novacart2024'

export async function POST(request: Request) {
  try {
    const { password } = await request.json()
    
    // Get admin password from environment variable or use default
    const adminPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD
    
    if (!password) {
      return NextResponse.json(
        { success: false, message: 'Password is required' },
        { status: 400 }
      )
    }
    
    if (password === adminPassword) {
      return NextResponse.json({ 
        success: true, 
        message: 'Authentication successful' 
      })
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid password' },
        { status: 401 }
      )
    }
  } catch {
    return NextResponse.json(
      { success: false, message: 'Authentication failed' },
      { status: 500 }
    )
  }
}

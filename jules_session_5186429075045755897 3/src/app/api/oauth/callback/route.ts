import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const provider = searchParams.get('provider');

  if (!code || !provider) {
    return NextResponse.json({ error: 'Missing code or provider' }, { status: 400 });
  }

  // 1. Exchange 'code' for access_token and refresh_token
  // 2. Fetch user profile from provider to get email address
  // 3. Store in Supabase 'email_connections' table securely linked to authenticated user

  console.log(`Mocking OAuth callback for provider ${provider} with code ${code}`);

  // Redirect user back to dashboard connections page after success
  return NextResponse.redirect(new URL('/dashboard/connections', request.url));
}

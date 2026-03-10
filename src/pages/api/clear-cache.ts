import type { NextRequest } from 'next/server';

export const config = {
  runtime: 'edge',
};

export default async function handler(req: NextRequest) {
  if (req.method !== 'GET') {
    return new Response(
      JSON.stringify({ success: false, message: 'Method Not Allowed' }),
      {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const url = new URL(req.url);
    const path = url.searchParams.get('path');

    if (!path) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Path parameter is required',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    if (path === 'all') {
      await fetch(`${url.origin}/api/revalidate?path=/`);
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Revalidated all pages',
          path: '/',
        }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    } else {
      await fetch(`${url.origin}/api/revalidate?path=${path}`);

      // Check if we need to redirect
      if (url.searchParams.get('redirect') === 'true') {
        const newPath = path.startsWith('/') ? path.substring(1) : path;
        const redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/${newPath}`;
        return Response.redirect(redirectUrl, 302);
      }

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Revalidation successful',
          path,
        }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  } catch (error: any) {
    console.error('Revalidation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Error during revalidation',
        error: error.message,
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

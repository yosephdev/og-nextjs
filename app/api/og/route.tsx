import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Get dynamic parameters from URL
    const title = searchParams.get('title') || 'ADS Tigray';
    const description = searchParams.get('description') || 'Open Graph Image Generation';
    const bgColor = searchParams.get('bgColor') || '#0070f3';
    const textColor = searchParams.get('textColor') || 'white';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: bgColor,
            fontSize: 60,
            fontWeight: 700,
            padding: '50px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: textColor,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 80, marginBottom: 20 }}>
              {title}
            </div>
            {description && (
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 400,
                  opacity: 0.9,
                  maxWidth: '1000px',
                }}
              >
                {description}
              </div>
            )}
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (e: any) {
    console.log(`Error generating OG image: ${e.message}`);
    return new Response(`Failed to generate the image: ${e.message}`, {
      status: 500,
    });
  }
}

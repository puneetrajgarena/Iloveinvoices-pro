import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { image } = await request.json();
    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    const matches = image.match(/^data:(.+);base64,(.+)$/);
    if (!matches) {
      return NextResponse.json({ error: 'Invalid image format' }, { status: 400 });
    }

    const mimeType = matches[1];
    const base64Data = matches[2];

    const apiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Extract invoice details from this image. Return ONLY a valid JSON object with these keys: id, billNumber, vendorName, vendorGSTIN, vendorAddress, vendorPhone, buyerName, subTotal, taxTotal, grandTotal. Do not include markdown code blocks or any other text.'
                },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64Data
                  }
                }
              ]
            }
          ]
        })
      }
    );

    const data = await apiResponse.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      throw new Error('No response from Gemini API');
    }

    const cleanJson = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    const invoiceData = JSON.parse(cleanJson);

    return NextResponse.json(invoiceData);
  } catch (err: any) {
    console.error('Gemini extraction error:', err);
    return NextResponse.json({ error: err.message || 'Failed to process invoice' }, { status: 500 });
  }
}

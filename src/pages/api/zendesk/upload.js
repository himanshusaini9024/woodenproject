import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import axios from 'axios';

export const config = {
  api: {
    bodyParser: false, // Required for file uploads
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const zendeskUsername = process.env.NEXT_PUBLIC_DB_ZENDESK_CLIENTID;
  const zendeskPassword = process.env.NEXT_PUBLIC_DB_ZENDESK_PASSWORD;
  const zendeskApi = process.env.NEXT_PUBLIC_DB_ZENDESK_API;

  if (!zendeskUsername || !zendeskPassword || !zendeskApi) {
    return res.status(500).json({ error: 'Zendesk credentials missing' });
  }

  const authHeader =
    'Basic ' +
    Buffer.from(`${zendeskUsername}/token:${zendeskPassword}`).toString(
      'base64'
    );

  try {
    // ✅ Correctly handle formidable v2+
    const form = formidable({ multiples: false });

    const [fields, files] = await form.parse(req);
    console.log('🚀 ~ handler ~ fields:', fields);

    if (!files.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const file = files.file[0]; // Extract file object
    const filePath = file.filepath || file.path; // Get correct path

    if (!filePath) {
      return res.status(500).json({ error: 'Invalid file path' });
    }

    const fileStream = fs.createReadStream(filePath);
    const filename = file.originalFilename || path.basename(filePath);

    // Upload the file to Zendesk
    const zendeskResponse = await axios.post(
      `${zendeskApi}uploads.json?filename=${filename}`,
      fileStream,
      {
        headers: {
          Authorization: authHeader,
          'Content-Type': file.mimetype || 'application/octet-stream',
        },
      }
    );

    return res.status(200).json({ token: zendeskResponse.data.upload.token });
  } catch (error) {
    console.error('Zendesk Upload Error:', error);
    return res.status(500).json({ error: 'Failed to upload file to Zendesk' });
  }
}

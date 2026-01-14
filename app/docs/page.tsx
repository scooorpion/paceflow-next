
import fs from 'fs';
import path from 'path';
import ClientDocs from './ClientDocs';

export default async function DocsPage() {
    const filePath = path.join(process.cwd(), 'description.md');
    let content = '';

    try {
        content = fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        console.error('Error reading description.md:', error);
        content = 'Documentation not found.';
    }

    return <ClientDocs content={content} />;
}

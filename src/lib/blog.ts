import fs from 'fs';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import path from 'path';
import { ReactElement } from 'react';

// Define the shape of our blog post metadata
export interface BlogPostMeta {
    slug: string;
    title: string;
    date: string;
    description: string;
    tags?: string[];
    [key: string]: any;
}

export interface BlogPost {
    meta: BlogPostMeta;
    content: ReactElement;
}

const blogDir = path.join(process.cwd(), 'content/blog');

// Ensure directory exists
if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir, { recursive: true });
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
    const filePath = path.join(blogDir, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    const fileContent = fs.readFileSync(filePath, 'utf8');

    const { content, frontmatter } = await compileMDX<BlogPostMeta>({
        source: fileContent,
        options: { parseFrontmatter: true }
    });

    return { meta: { ...frontmatter, slug } as BlogPostMeta, content };
}

export async function getBlogPosts(): Promise<BlogPostMeta[]> {
    if (!fs.existsSync(blogDir)) return [];

    const files = fs.readdirSync(blogDir);
    const posts: BlogPostMeta[] = [];

    for (const file of files) {
        if (!file.endsWith('.mdx')) continue;
        const slug = file.replace('.mdx', '');
        const filePath = path.join(blogDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const { data } = matter(fileContent);

        posts.push({ ...data, slug } as BlogPostMeta);
    }

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

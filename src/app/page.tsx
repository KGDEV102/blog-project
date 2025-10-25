
import { BlogLists } from '@/components/BlogLists';
import { BlogPreview } from '@/components/BlogPreview';
import { getBlogs } from '@/server/Blog';



export default async function Home() {
    const { blogs, tags } = await getBlogs();
    return <BlogLists blogs={blogs} tags={tags} />
}


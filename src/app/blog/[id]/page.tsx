import { BlogHeader } from '@/components/BlogHeader';
import { getBlogDetail } from '@/server/Blog';
import React from 'react';
import parse from 'html-react-parser';
import detail from "./id.module.css";
async function BlogDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;    
    const {title,createdAt,author,bodyHTML} = await getBlogDetail(
        Number(id)
    );
   
    return (
        <div className='layout'>
            <div className='max-w-[50%]'>
                <h1 className='text-center my-10 text-[2rem] font-bold'>
                    {title}
                </h1>
                <div className='flex justify-center mb-4'>
                    <BlogHeader
                        author={author}
                        createdAt={createdAt}
                    ></BlogHeader>
                </div>
                <div  className={detail.html}>{parse(bodyHTML)}</div>
            </div>
        </div>
    );
}

export default BlogDetail;
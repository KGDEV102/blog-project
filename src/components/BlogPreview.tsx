import { BlogPost } from '@/types/blog';
import React from 'react'
import { BlogHeader } from './BlogHeader';

export const BlogPreview: React.FC<BlogPost> = (props) => {
  const { title, bodyText, tags, author, createdAt } = props;
  const previewText: string = bodyText.substring(0, 150) + '...';
  return (
    <div>
      <BlogHeader author={author} createdAt={createdAt} />
      <h2 className='font-bold'>{title}</h2>
      <p className='mt-2'>{previewText}</p>
      <div className='flex gap-3'>
        {tags.map((tag, index) => (
          <p key={index} className='bg-sky-600 px-2 mt-2 font-semibold rounded-xl text-zinc-800'>{tag}</p>
        ))}
      </div>
    </div>
  )
}

'use client'
import React, { useEffect, useMemo } from 'react'
import { useState } from 'react';
import { BlogPreview } from './BlogPreview';
import { BlogPost } from '@/types/blog';
export const BlogLists = ({blogs,tags}) => {
 
          
   const [filterWords, setFilterWords] = useState<string[]>([]);
    const handleFilter = (tag: string) => {
        setFilterWords(
            prev =>
                prev.includes(tag)
                    ? prev.filter(item => item !== tag) 
                    : [...prev, tag]
        );
    };
   const filterBlogs: BlogPost[] = useMemo(() => {
       return blogs.filter(blog =>
           filterWords.every(tag => blog.tags.includes(tag))
       );
   }, [blogs, filterWords]);
   
    useEffect(() => {
        console.log(filterWords);
         console.log(filterBlogs);
   },[filterWords,filterBlogs])
    return (
        <main className='layout'>
            <title>Home Page</title>
            <section>
                <div className='mt-3 text-center'>
                    <h1 className='text-[3rem]'>Welcome to KGDEV</h1>
                    <p>
                        A full-stack blog made with Next.js, Tailwind css,
                        Github GraphQL
                    </p>
                </div>
            </section>

            <section className='flex flex-col items-center text-[1.15rem] mt-12'>
                <div className='flex gap-3 mb-12'>
                    {tags.map((tag, index) => (
                        <button
                            key={index}
                            className={`${
                                filterWords.includes(tag)
                                    ? 'label-selected'
                                    : 'label'
                            } hover:bg-sky-400 transition-all duration-300`}
                            onClick={() => {
                                handleFilter(tag);
                            }}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
                <div className='flex flex-col gap-3'></div>
                {filterBlogs.map((blog, index) => (
                    <div
                        key={index}
                        className='max-w-[28em] max-h-[20em] overflow-hidden mx-6 mb-6 bg-neutral-300 text-zinc-800 rounded-lg p-4 hover:bg-neutral-500 hover:text-neutral-300 transition-all duration-300'
                    >
                        <a href={blog.url}>
                            <BlogPreview
                                title={blog.title}
                                bodyText={blog.bodyText}
                                tags={blog.tags}
                                author={blog.author}
                                createdAt={blog.createdAt}
                            />
                        </a>
                    </div>
                ))}
            </section>
        </main>
    ); 
   
}

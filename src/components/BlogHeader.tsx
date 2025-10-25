import React from 'react';
interface headerProps {
    createdAt: string;
    author: {
        name: string;
        avatar: string;
        url: string;
    };
}
export const BlogHeader: React.FC<headerProps> = props => {
    const { author, createdAt } = props;
    const createDate: Date = new Date(createdAt);
    const options:Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "short",
        day:"numeric"
    }
    return (
        <div className='flex'>
            <img
                src={author.avatar}
                alt={author.name}
                className='rounded-[50%] max-w-[50px] max-h-[50px] mb-4 mr-4'
            />
            <div className='flex flex-col'>
                <p className='font-semibold text-[1rem]'>{author.name}</p>
                <div className='flex flex-wrap'>
                    <li className='list-none font-normal text-[0.85rem] mr-8'>{author.url}</li>
                    <li>{createDate.toLocaleDateString('en-US',options)}</li>
                </div>
            </div>
        </div>
    );
};

import { discussionGql } from "./GithubGraphQL";
import { discussionDetailGql } from "./GithubGraphQL";
import { BlogDetail, BlogPost } from "@/types/blog";
const API_URL = 'https://api.github.com/graphql';
const GH_ACCESS_TOKEN = process.env.GH_ACCESS_TOKEN;
const DISCUSSION_CATEGORY_ID = process.env.DISCUSSION_CATEGORY_ID;

export const getBlogs = async():Promise<BlogPost[]> => {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            Authorization: `token ${GH_ACCESS_TOKEN}`,
            'Content-Type': "application/json"
        },
        body: JSON.stringify({ query: discussionGql(DISCUSSION_CATEGORY_ID) })
    });
    const data = await res.json();
    // console.log(data);
    const discussions = data.data.repository.discussions.nodes;
    // console.log(discussions);
    const posts = discussions.map((discussion: BlogPost) => {
        const {
            title,
            author,
            createdAt,
            number: id,
            bodyHTML: html,
            bodyText,
            labels,
            url:discussionUrl
        } = discussion;
        const url = `/blog/${id}`;
        const authorUrl = author.url;
        const authorName = author.login;
        const authorAvatar = author.avatarUrl;
        const tags: string[] = labels.nodes.map((tag: { name: string }) => {
            return tag.name;
        });
        const post = {
            id,
            url,
            createdAt,
            discussionUrl,
            title,
            html,
            bodyText,
            tags,

            author: { url: authorUrl, name: authorName, avatar: authorAvatar }
        };
        return post;
    })
    // console.log(posts);
    const tags: string[] = [];
    for (const blog of posts) {
        for (const tag of blog.tags) {
            if (!tags.includes(tag)) tags.push(tag);
        }
    }
    return {
        blogs: posts,
        tags:tags
    }
  
}


export const getBlogDetail = async (blogId:number): Promise<BlogDetail> => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            Authorization: `token ${GH_ACCESS_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: discussionDetailGql(blogId) })
    });
    const data = await res.json();
    const blog = data.data.repository.discussion;
    console.log(blog);
    const { title, author, createdAt, bodyHTML } = blog;
    const authorUrl = author.url;
    const authorName = author.login;
    const authorAvatar = author.avatarUrl;

    const post = {
        createdAt,
        title,
        bodyHTML,
        author: { url: authorUrl, name: authorName, avatar: authorAvatar }
    };
    return post;    
};
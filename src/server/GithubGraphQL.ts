
export const discussionGql = (ghDiscussionCategoryId: string | undefined) => {
    return `{
  repository(owner: "KGDEV102", name: "blog-project") {
    discussions(first: 100, categoryId:"${ghDiscussionCategoryId}") {
      nodes {
        title
        url
        number
        bodyHTML
        bodyText
        createdAt
        lastEditedAt
        author {
          login
          url
          avatarUrl
        }
        labels(first: 100) {
            nodes {
              name
            }
        }
      }
    }
  }
}`;
}


export const discussionDetailGql = (blogId: number | undefined) => {
    return `{
    repository(owner: "KGDEV102", name: "blog-project") {
      discussion(number: ${blogId}) {
        title
        bodyHTML
        createdAt
        author {
          login
          url
          avatarUrl
        }
      }
    }
  }`;
};

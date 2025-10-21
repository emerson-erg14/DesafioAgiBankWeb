const blogPageSelectors = {

    // Elementos específicos de páginas do blog
    PAGE_TITLE: 'h1',
    BREADCRUMB: '.breadcrumb',
    CONTENT_AREA: '.content, .post-content, .article-content',
    AUTHOR_INFO: '.author, .byline',
    PUBLISH_DATE: '.date, .published',
    TAGS: '.tags, .categories',
    SHARE_BUTTONS: '.share, .social-share',
    RELATED_POSTS: '.related-posts, .similar-posts',
    COMMENTS_SECTION: '.comments, #comments',
    COMMENT_FORM: '.comment-form',
    SUBSCRIBE_FORM: '.newsletter, .subscribe',

    // Elementos de validação
    SUCCESS_MESSAGE: '.success, .alert-success',
    ERROR_MESSAGE: '.error, .alert-error',
    LOADING_INDICATOR: '.loading, .spinner',
}

module.exports = blogPageSelectors;
class MyComment {
    constructor(id, userId, content) {
        this.replies = [];
        this.id = id;
        this.userId = userId;
        this.content = content;
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
class Post {
    constructor(id, userId, content) {
        this.likes = [];
        this.comments = [];
        this.id = id;
        this.userId = userId;
        this.content = content;
    }
    addLike(userId) {
        if (this.likes.indexOf(userId) === -1) {
            this.likes.push(userId);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class User {
    constructor(id) {
        this.posts = [];
        this.followers = [];
        this.id = id;
    }
    createPost(content) {
        const newPost = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(newPost);
        return newPost;
    }
    comment(postId, commentContent, postList) {
        const post = postList.find(p => p.id === postId);
        if (post) {
            const newComment = new MyComment(post.comments.length + 1, this.id, commentContent);
            post.addComment(newComment);
        }
    }
    follow(user) {
        if (this.followers.indexOf(user) === -1) {
            this.followers.push(user);
        }
    }
    likePost(postId, postList) {
        const post = postList.find(p => p.id === postId);
        if (post) {
            post.addLike(this.id);
        }
    }
    viewFeed() {
        let feed = [];
        this.followers.forEach(user => {
            feed = feed.concat(user.posts);
        });
        return feed;
    }
}
// ====== Demo sử dụng ======
const user1 = new User(1);
const user2 = new User(2);
// user1 tạo bài đăng
const post1 = user1.createPost("Hello world!");
const post2 = user1.createPost("Bài đăng thứ 2");
// user2 follow user1
user2.follow(user1);
// user2 like post1
user2.likePost(1, [post1, post2]);
// user2 comment vào post2
user2.comment(2, "Bình luận vào bài 2", [post1, post2]);
// Xem feed của user2
console.log(user2.viewFeed());

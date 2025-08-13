class MyComment {
    public id: number;
    public userId: number;
    public content: string;
    public replies: MyComment[] = [];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
    }

    addReply(reply: MyComment) {
        this.replies.push(reply);
    }
}

class Post {
    public id: number;
    public likes: number[] = [];
    public comments: MyComment[] = [];
    public userId: number;
    public content: string;

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
    }

    addLike(userId: number) {
        if (this.likes.indexOf(userId) === -1) {
            this.likes.push(userId);
        }
    }

    addComment(comment: MyComment) {
        this.comments.push(comment);
    }
}

class User {
    public id: number;
    public posts: Post[] = [];
    public followers: User[] = [];

    constructor(id: number) {
        this.id = id;
    }

    createPost(content: string) {
        const newPost = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(newPost);
        return newPost;
    }

    comment(postId: number, commentContent: string, postList: Post[]) {
        const post = postList.find(p => p.id === postId);
        if (post) {
            const newComment = new MyComment(post.comments.length + 1, this.id, commentContent);
            post.addComment(newComment);
        }
    }

    follow(user: User) {
        if (this.followers.indexOf(user) === -1) {
            this.followers.push(user);
        }
    }

    likePost(postId: number, postList: Post[]) {
        const post = postList.find(p => p.id === postId);
        if (post) {
            post.addLike(this.id);
        }
    }

    viewFeed() {
        let feed: Post[] = [];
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

import PostItem from "./PostItem";

function PostList({
  posts,
  fetchPosts,
  setSelectedPost,
  selectedPost,
  user
}) {

  if (posts.length === 0) {

    return (

      <div className="empty-state">

        <div className="empty-icon">✎</div>

        <h3>No stories found.</h3>

        <p>
          There is nothing here yet. Be the first to share an idea!
        </p>

      </div>

    );

  }

  return (

    <div className="post-list">

      {posts.map((post, index) => (

        <PostItem
          key={post._id}
          post={post}
          fetchPosts={fetchPosts}
          setSelectedPost={setSelectedPost}
          isActive={selectedPost?._id === post._id}
          index={index}
          user={user}
        />

      ))}

    </div>

  );

}

export default PostList;
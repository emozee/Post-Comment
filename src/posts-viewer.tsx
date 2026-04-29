import { useEffect, useState } from "react";

// Types stay the same
type Post = Readonly<{ id: number; userId: number; title: string; body: string }>;
type comment = Readonly<{ id: number; postId: number; name: string; email: string; body: string }>;
type User = Readonly<{ id: number; name: string }>;

export function PostsViewer() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<comment[]>([]);
  const [author, setAuthor] = useState<User | null>(null); // State for the author
  
  // 21. Loading & Search State
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all posts once
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((r) => r.json())
      .then(setPosts);
  }, []);

  // 22. Fetch Comments AND Author when post changes
  useEffect(() => {
    if (!selectedPost) {
      setComments([]);
      setAuthor(null);
      return;
    }

    setIsLoadingComments(true);

    // Fetch comments
    fetch(`https://jsonplaceholder.typicode.com/posts/${selectedPost.id}/comments`)
      .then((r) => r.json())
      .then((data) => {
        setComments(data);
        setIsLoadingComments(false);
      });

    // 24. Fetch Author
    fetch(`https://jsonplaceholder.typicode.com/users/${selectedPost.userId}`)
      .then((r) => r.json())
      .then(setAuthor);

  }, [selectedPost?.id, selectedPost?.userId]);

  // 22 (cont). Filter logic: only show posts that match the search box
  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col md:flex-row gap-8 p-6 max-w-6xl mx-auto h-screen">
      
      {/* LEFT SIDE: Search & List */}
      <div className="md:w-1/3 flex flex-col h-full border-r pr-4">
        <h2 className="text-2xl font-bold mb-4">Posts</h2>
        
        {/* 22. Search Box */}
        <input 
          type="text"
          placeholder="Search titles..."
          className="p-2 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <ul className="space-y-2 overflow-y-auto">
          {filteredPosts.map((p) => (
            <li
              key={p.id}
              onClick={() => setSelectedPost(p)}
              // 25. Highlight selected post
              className={`
                p-3 border rounded-lg cursor-pointer transition-all
                hover:bg-blue-50 
                ${selectedPost?.id === p.id ? "bg-blue-600 text-white border-blue-700 shadow-md" : "bg-white border-gray-200 text-gray-800"}
              `}
            >
              {p.title}
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SIDE: Details */}
      <div className="md:w-2/3 overflow-y-auto px-4">
        {!selectedPost ? (
          <div className="flex items-center justify-center h-full text-gray-400 italic">
            Select a post to see details
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* 23. Back Button */}
            <button 
              onClick={() => setSelectedPost(null)}
              className="text-sm text-blue-600 hover:underline mb-4 flex items-center gap-1"
            >
              ← Back to list
            </button>

            <section>
              <h2 className="text-3xl font-extrabold capitalize mb-1">{selectedPost.title}</h2>
              {/* 24. Show Author */}
              <p className="text-sm text-gray-500 mb-4">
                By: <span className="font-semibold text-gray-800">{author ? author.name : "Loading author..."}</span>
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">{selectedPost.body}</p>
            </section>

            <hr />

            <section>
              <h3 className="text-xl font-semibold mb-4">Comments</h3>
              
              {/* 21. Loading Message */}
              {isLoadingComments ? (
                <div className="flex items-center gap-2 text-blue-500 animate-pulse">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  Loading comments...
                </div>
              ) : (
                <div className="space-y-4">
                  {comments.map((c) => (
                    <div key={c.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <p className="font-bold text-sm text-blue-600">{c.email}</p>
                      <p className="text-gray-700 mt-1">{c.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

// Bhuwan sir's coding//

// import { useEffect, useState } from "react";

// type Post    = Readonly<{ id: number; title: string; body: string }>;
// type Comment = Readonly<{ id: number; postId: number; name: string; email: string; body: string }>;

// export function PostsViewer() {
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [selectedPost, setSelectedPost] = useState<Post | null>(null);
//   const [comments, setComments] = useState<Comment[]>([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then(r => r.json()).then(setPosts);
//   }, []);

//   useEffect(() => {
//     if (!selectedPost) return;
//     fetch(`https://jsonplaceholder.typicode.com/posts/${selectedPost.id}/comments`)
//       .then(r => r.json()).then(setComments);
//   }, [selectedPost?.id]);

//   return (
//     <div className="flex gap-4 p-4">
//       <ul className="w-1/3 space-y-2">
//         {posts.map(p => (
//           <li key={p.id} onClick={() => setSelectedPost(p)}
//               className="cursor-pointer rounded-md border border-gray-200 bg-white p-3 hover:bg-gray-50">
//             {p.title}
//           </li>
//         ))}
//       </ul>
//       <div className="flex-1">
//         {selectedPost ? (
//           <div className="space-y-4">
//             <h2 className="text-xl font-bold">{selectedPost.title}</h2>
//             <p>{selectedPost.body}</p>
//             <h3 className="font-bold">Comments</h3>
//             <ul className="space-y-2">
//               {comments.map(c => (
//                 <li key={c.id} className="rounded-md bg-gray-50 p-3">
//                   <strong>{c.name}</strong> — {c.email}
//                   <p>{c.body}</p>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ) : (
//           <p className="text-gray-500">Click a post to see details</p>
//         )}
//       </div>
//     </div>
//   );
// }
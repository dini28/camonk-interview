import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/api/blogs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function BlogDetail() {
    const [liked, setLiked] = useState(false);
    const [baseCount] = useState({ blogLikes: 0 });

    const likeCount = baseCount.blogLikes + (liked ? 1 : 0);

    function toggleLike() {
        setLiked(prev => !prev);
    }

    const { id } = useParams<{ id: string }>();
    const blogId = Number(id);

    // Scroll to top when blog ID changes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [blogId]);

    const {
        data: blog,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["blog", blogId],
        queryFn: () => fetchBlogById(blogId),
        enabled: !!blogId,
    });

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto h-full pb-10">
                <Skeleton className="h-[400px] w-full rounded-xl mb-6 shadow-sm" />

                <div className="space-y-8">
                    <div className="space-y-6">
                        <Skeleton className="h-10 w-3/4 md:w-1/2" /> {/* Title */}

                        <div className="flex items-center justify-between py-4 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className="space-y-1.5">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-3 w-48" />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-4 w-16" />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Skeleton className="h-6 w-20 rounded-full" />
                        <Skeleton className="h-6 w-24 rounded-full" />
                        <Skeleton className="h-6 w-16 rounded-full" />
                    </div>

                    <Skeleton className="h-20 w-full border-l-4 border-gray-200 pl-4" /> {/* Description quote */}

                    <div className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[95%]" />
                        <Skeleton className="h-4 w-[90%]" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[92%]" />
                        <br />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[98%]" />
                        <Skeleton className="h-4 w-[85%]" />
                    </div>
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="text-center text-red-500 py-10">
                <h2 className="text-2xl font-bold">Error loading blog</h2>
                <p>{error?.message || "Blog not found"}</p>
            </div>
        );
    }

    return (
        <article className="h-full pb-10">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl mb-6 shadow-md">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="object-cover w-full h-full"
                />
            </div>

            <div className="space-y-6">
                <div className="space-y-4">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
                        {blog.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border border-gray-200">
                                <AvatarImage src={blog.author?.avatar} alt={blog.author?.name} />
                                <AvatarFallback>{blog.author?.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="text-sm font-semibold text-gray-900">{blog.author?.name || "Unknown Author"}</p>
                                <p className="text-xs text-gray-500">{blog.author?.designation || "Contributor"} • {new Date(blog.date).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-500 text-sm">
                            <div onClick={toggleLike} className="flex items-center gap-1.5 cursor-pointer">
                                <Heart
                                    className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'
                                        }`}
                                />
                                <span className={liked ? 'text-red-500' : 'text-gray-600'}>
                                    {likeCount} {likeCount === 1 ? 'like' : 'likes'}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MessageCircle className="w-4 h-4" />
                                <span>{blog.comments} comments</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {blog.category.map((cat) => (
                        <Badge key={cat} variant="secondary" className="px-3 py-1 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">
                            {cat}
                        </Badge>
                    ))}
                </div>

                <div className="text-lg text-gray-500 font-medium border-l-4 border-gray-200 pl-4 italic">
                    {blog.description}
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap pb-10">
                    {blog.content}
                </div>
            </div>
        </article>
    );
}

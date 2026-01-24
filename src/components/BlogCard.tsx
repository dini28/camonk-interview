import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { Blog } from "@/types/blog";
import { Heart, MessageCircle, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogCardProps {
    blog: Blog;
    isActive?: boolean;
    variant?: "default" | "compact";
}

export default function BlogCard({ blog, isActive, variant = "default" }: BlogCardProps) {
    const [liked, setLiked] = useState(false);
    const [baseCount] = useState({ blogLikes: 0 });
    const likeCount = baseCount.blogLikes + (liked ? 1 : 0);

    function toggleLike() {
        setLiked(prev => !prev);
    }


    const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    if (variant === "compact") {
        return (
            <Card className={`group flex flex-row overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-lg h-40 ${isActive
                ? 'bg-gray-50/50 border-l-4 border-2 border-emerald-600 relative shadow-md'
                : 'bg-white border-2 hover:border-emerald-400'
                }`}>

                <div className="w-32 h-40 border-r-2 border-gray-900 overflow-hidden shrink-0">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                </div>

                <div className="flex flex-col p-4 flex-1 justify-between gap-2">
                    <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            <span className="text-emerald-900">{blog.category[0]}</span>
                            <span>•</span>
                            <span className="text-gray-500">{formattedDate}</span>
                        </div>

                        <h3 className={`text-sm font-bold line-clamp-2 leading-relaxed group-hover:text-emerald-600 transition-colors ${isActive ? 'text-emerald-600' : 'text-gray-900'}`}>
                            <Link to={`/blogs/${blog.id}`} className="focus:outline-none">
                                {blog.title}
                            </Link>
                        </h3>
                        <span className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed">
                            {blog.description}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-50 border-dashed">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Avatar className="h-5 w-5 border border-white shadow-sm">
                                <AvatarImage src={blog.author?.avatar} />
                                <AvatarFallback className="text-[9px] bg-blue-50 text-blue-600 font-bold">{blog.author?.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="truncate max-w-[120px] font-medium">{blog.author?.name}</span>
                        </div>
                    </div>
                </div>
            </Card>
        );
    }

    // Default Grid Variant
    return (
        <Card className={`flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-gray-200/60 group bg-white`}>

            <div className="relative w-full overflow-hidden">
                <AspectRatio ratio={16 / 9} className="w-full h-full">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                </AspectRatio>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-300" />

                <div className="absolute top-4 left-4 flex gap-2">
                    {blog.category.slice(0, 2).map((cat) => (
                        <Badge key={cat} className="bg-white/90 text-emerald-900 hover:bg-white backdrop-blur-sm border-0 font-bold px-2.5 py-0.5 text-xs shadow-sm">
                            {cat}
                        </Badge>
                    ))}
                </div>

                <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-black/40 text-white border-none backdrop-blur-md px-2 py-0.5 text-[10px] uppercase tracking-wider">
                        5 min read
                    </Badge>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-3 text-xs font-medium text-muted-foreground">
                    <div className="flex items-center gap-1.5 text-gray-900 bg-emerald-50 px-2 py-1 rounded-md">
                        <CalendarDays className="w-3.5 h-3.5" />
                        <span>{formattedDate}</span>
                    </div>
                </div>
            </div>

            <CardHeader className="flex-1 pb-2 px-6 space-y-3">
                <CardTitle className="line-clamp-2 text-xl font-extrabold tracking-tight text-gray-900 group-hover:text-emerald-700 transition-colors leading-tight">
                    <Link to={`/blogs/${blog.id}`}>
                        {blog.title}
                    </Link>
                </CardTitle>

                <CardDescription className="line-clamp-3 text-gray-500 leading-relaxed text-sm">
                    {blog.description}
                </CardDescription>
            </CardHeader>

            <CardContent className="pb-4 px-6">
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div onClick={toggleLike} className="flex items-center gap-1.5 cursor-pointer">
                            <Heart
                                className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'
                                    }`}
                            />
                            <span className={liked ? 'text-red-500' : 'text-gray-600'}>
                                {likeCount} {likeCount === 1 ? 'like' : 'likes'}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 transition-colors group-hover:text-blue-500" title="Comments">
                            <MessageCircle className="w-4 h-4" />
                            <span className="font-semibold">{blog.comments}</span>
                        </div>
                    </div>

                    <Link to={`/blogs/${blog.id}`}>
                        <Button variant="secondary" className="text-gray-600 font-bold flex items-center cursor-pointer gap-1 hover:text-gray-950">
                            Read More <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </CardContent>

            <CardFooter className="pt-0 pb-5 px-6 mt-auto">
                <div className="flex items-center justify-between w-full bg-gray-50 rounded-xl p-3 group-hover:bg-blue-50/50 transition-colors duration-300">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 border border-gray-700 shadow-sm">
                            <AvatarImage src={blog.author?.avatar} alt={blog.author?.name} />
                            <AvatarFallback className="bg-emerald-600 text-white font-bold">{blog.author?.name?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-gray-900 leading-none">{blog.author?.name || "Unknown"}</span>
                            <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mt-1">{blog.author?.designation}</span>
                        </div>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}

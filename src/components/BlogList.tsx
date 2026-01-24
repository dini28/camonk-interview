import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "@/api/blogs";
import BlogCard from "@/components/BlogCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator"
import {
    Menubar,
    MenubarContent,
    MenubarMenu,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { Filter } from "lucide-react";
import { useParams } from "react-router-dom";

interface BlogListProps {
    viewMode?: "grid" | "sidebar";
}

export default function BlogList({ viewMode = "grid" }: BlogListProps) {
    const { id } = useParams<{ id: string }>();
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ["blogs"],
        queryFn: fetchBlogs,
    });

    const [selectedCategory, setSelectedCategory] = useState("ALL");

    const categories = useMemo(() => {
        if (!blogs) return ["ALL"];
        const allCats = blogs.flatMap((b) => b.category);
        return ["ALL", ...new Set(allCats)];
    }, [blogs]);

    const filteredBlogs = useMemo(() => {
        if (!blogs) return [];
        if (selectedCategory === "ALL") return blogs;
        return blogs.filter((b) => b.category.includes(selectedCategory));
    }, [blogs, selectedCategory]);

    if (isLoading) {
        return (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex-1 flex flex-col space-y-4 pr-2"}>
                {[...Array(6)].map((_, i) => (
                    viewMode === "grid" ? (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[200px] w-full rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-[80%]" />
                            </div>
                        </div>
                    ) : (
                        <div key={i} className="flex gap-3 p-2">
                            <Skeleton className="h-20 w-28 rounded-md shrink-0" />
                            <div className="flex flex-col justify-between flex-1 py-1">
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-3 w-2/3" />
                                </div>
                                <div className="flex gap-2">
                                    <Skeleton className="h-3 w-8" />
                                    <Skeleton className="h-3 w-8" />
                                </div>
                            </div>
                        </div>
                    )
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-500 py-10">
                <p>Error loading blogs</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-transparent">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <h2 className="text-xl font-bold text-emerald-500">Latest Blogs</h2>
                <Menubar className="border-none bg-transparent shadow-none p-0">
                    <MenubarMenu>
                        <MenubarTrigger className="cursor-pointer bg-white border border-gray-200 hover:bg-gray-50 data-[state=open]:bg-gray-100 transition-colors h-9 px-3">
                            <Filter className="w-4 h-4 mr-2 text-gray-500" />
                            <span className="text-gray-700 text-sm">Filter</span>
                        </MenubarTrigger>
                        <MenubarContent align="end">
                            <MenubarRadioGroup value={selectedCategory} onValueChange={setSelectedCategory}>
                                {categories.map((cat) => (
                                    <MenubarRadioItem key={cat} value={cat}>
                                        {cat}
                                    </MenubarRadioItem>
                                ))}
                                <Separator />
                            </MenubarRadioGroup>
                        </MenubarContent>
                    </MenubarMenu>
                </Menubar>
            </div>

            <div className={viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8"
                : "flex-1 min-h-0 flex flex-col space-y-2 pr-2 pb-4"
            }>
                {filteredBlogs.map((blog) => (
                    <BlogCard
                        key={blog.id}
                        blog={blog}
                        isActive={viewMode === "sidebar" && String(blog.id) === id}
                        variant={viewMode === "sidebar" ? "compact" : "default"}
                    />
                ))}
                {filteredBlogs.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-500">
                        No blogs found in this category.
                    </div>
                )}
            </div>
        </div>
    );
}

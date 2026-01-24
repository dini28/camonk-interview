import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "@/api/blogs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function CreateBlog({ onClose }: { onClose: () => void }) {
    const queryClient = useQueryClient();
    const [showCancelAlert, setShowCancelAlert] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        description: "",
        coverImage: "",
        content: "",
    });

    const mutation = useMutation({
        mutationFn: createBlog,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
            onClose();
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newBlog = {
            ...formData,
            category: formData.category.split(",").map((c) => c.trim().toUpperCase()),
            date: new Date().toISOString(),
            likes: 0,
            comments: 0,
            author: {
                name: "Guest User",
                avatar: "https://github.com/shadcn.png",
                designation: "Community Member",
            },
        };
        mutation.mutate(newBlog as any);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleClose = () => {
        const hasContent = Object.values(formData).some(value => value.trim() !== "");
        if (hasContent) {
            setShowCancelAlert(true);
        } else {
            onClose();
        }
    };

    const confirmClose = () => {
        setShowCancelAlert(false);
        onClose();
    };

    return (
        <Dialog open={true} onOpenChange={handleClose}>
            <DialogContent className="w-[95vw] sm:w-[90vw] md:w-[80vw] lg:w-[70vw] xl:max-w-4xl max-h-[95vh] overflow-y-auto md:overflow-y-visible">
                <DialogHeader>
                    <DialogTitle className="text-2xl">Create New Blog</DialogTitle>
                </DialogHeader>

                <Separator />

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label
                                htmlFor="title"
                                className="text-sm font-medium leading-none"
                            >
                                Title
                            </label>
                            <Input
                                id="title"
                                name="title"
                                placeholder="Enter blog title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="category"
                                className="text-sm font-medium leading-none"
                            >
                                Category (comma separated)
                            </label>
                            <Input
                                id="category"
                                name="category"
                                placeholder="TECH, FINANCE"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="description"
                            className="text-sm font-medium leading-none"
                        >
                            Short Description
                        </label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Brief summary of the blog..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="coverImage"
                            className="text-sm font-medium leading-none"
                        >
                            Cover Image URL
                        </label>
                        <Input
                            id="coverImage"
                            name="coverImage"
                            placeholder="https://example.com/image.jpg"
                            value={formData.coverImage}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="content"
                            className="text-sm font-medium leading-none"
                        >
                            Content
                        </label>
                        <Textarea
                            id="content"
                            name="content"
                            placeholder="Write your blog content here..."
                            className="min-h-[200px]"
                            value={formData.content}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={mutation.isPending}>
                            {mutation.isPending ? "Creating..." : "Publish Blog"}
                        </Button>
                    </div>
                </form>
            </DialogContent>

            <AlertDialog open={showCancelAlert} onOpenChange={setShowCancelAlert}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Discard changes?</AlertDialogTitle>
                        <AlertDialogDescription>
                            You have unsaved changes. Are you sure you want to discard them?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Continue editing</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmClose}>
                            Discard
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Dialog>
    );
}
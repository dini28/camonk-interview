import React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import CreateBlog from '@/components/CreateBlog';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { BriefcaseBusiness, SquareUser, Menu, Users, BookOpenText, CalendarCheck, Waypoints, UserPlus, UserCheck, NotebookPen, ShieldUser, ArrowDownToLine, Fullscreen, Bot, HandCoins, FileUser, Activity, BrainCircuit, Calculator, Sigma, ChartScatter, BarChart2, Code, Eye, FileSpreadsheet, ChartPie, CircleDollarSign, Search, Landmark, HeartHandshake, NotepadTextDashed, GraduationCap, PlaneLanding, TrendingUpDown, Download, BringToFront } from "lucide-react";
import { Link } from "react-router-dom";

const interview = [
    {
        icons: <BriefcaseBusiness />,
        title: "Interview Prep Workshop",
        description: "Comprehensive workshop to ace your campus placements",
    },
    {
        icons: <SquareUser />,
        title: "Mega Prep Bootcamp",
        description: "Ace ICAI Campus Placements",
    },
    {
        icons: <TrendingUpDown />,
        title: "Interview Prep Workshop 2.0",
        description: "GIR Weekend Batch for Experienced CAs",
    },
    {
        icons: <PlaneLanding />,
        title: "Articleship Training Masterclass",
        description: "Land Articleship for your dream job",
    },
    {
        icons: <GraduationCap />,
        title: "Industrial Training Masterclass",
        description: "Free masterclass for CA Articles",
    },
    {
        icons: <Download />,
        title: "Free resources",
        description: "Resources to kickstart your interview prep",
    },
    {
        icons: <BringToFront />,
        title: "Placement drive",
        description: "Get hired by top companies",
    },
    {
        icons: <NotepadTextDashed />,
        title: "Aptitude tests",
        description: "Brush up your technical concepts",
    },
    {
        icons: <ArrowDownToLine />,
        title: "Free Downloadable Resources",
        description: "Get free resources to help in your CA journey.",
    },
    {
        icons: <Eye />,
        title: "View All Courses",
        description: "View all our available placement prep course"
    }
]

const masterclass = [
    {
        icons: <ChartPie />,
        title: "Statutory Audit",
        description: "Master the art of statutory audits",
    },
    {
        icons: <Search />,
        title: "Internal Audit",
        description: "Optimize company process to profitability",
    },
    {
        icons: <CircleDollarSign />,
        title: "Finance",
        description: "Your entry into Finance domain",
    },
    {
        icons: <HandCoins />,
        title: "Indirect Taxation",
        description: "Become an Indirect Tax Expert",
    },
    {
        icons: <Landmark />,
        title: "Investment Banking",
        description: "Become a matchmaker between companies",
    },
    {
        icons: <HeartHandshake />,
        title: "Management Consulting",
        description: "Help businesses make right decisions",
    },
    {
        icons: <BriefcaseBusiness />,
        title: "Financial Due Diligence",
        description: "Your Pathway to Become an FDD Expert",
    },
    {
        icons: <Eye />,
        title: "View All Masterclasses",
        description: "View all our available masterclasses"
    }
]

const upskill = [
    {
        icons: <Calculator />,
        title: "Financial Modeling & Valuation",
        description: "Your gateway to Finance & IB",
    },
    {
        icons: <BrainCircuit />,
        title: "AI For Finance",
        description: "AI For Finance",
    },
    {
        icons: <FileSpreadsheet />,
        title: "Excel Mastery",
        description: "Most important foundational skill to learn",
    },
    {
        icons: <Sigma />,
        title: "Sap FICO",
        description: "Tool used by Top MNCs for Finance",
    },
    {
        icons: <ChartScatter />,
        title: "Alteryx",
        description: "Present data in insightful visual dashboard",
    },
    {
        icons: <BarChart2 />,
        title: "Tableau",
        description: "Understand your data to draw insights",
    },
    {
        icons: <Code />,
        title: "Python For Finance",
        description: "10X your productivity using Technology",
    },
    {
        icons: <Eye />,
        title: "View All Courses",
        description: "View all our available upskill courses"
    }
]

const tools = [
    {
        icons: <Bot />,
        title: "Interview Bot",
        description: "Practice Mock Interviews with Al Bot",
    },
    {
        icons: <FileUser />,
        title: "Resume Scorer",
        description: "Check if your resume will be shortlisted?",
    },
    {
        icons: <HandCoins />,
        title: "Salary Estimator",
        description: "Know the market compensation for your profile",
    },
    {
        icons: <Activity />,
        title: "Articleship Scorer",
        description: "Check your articleship suitability"
    }
]

const more = [
    {
        icons: <Users />,
        title: "WhatsApp Communities",
        description: "Get real-time updates on new opportunities"
    },
    {
        icons: <BookOpenText />,
        title: "Free Courses",
        description: "With recorded videos"
    },
    {
        icons: <CalendarCheck />,
        title: "Events",
        description: "Learn with Leaders - LIVE"
    },
    {
        icons: <Waypoints />,
        title: "Jobs",
        description: "Exciting Finance Jobs @ Top Companies"
    },
    {
        icons: <UserPlus />,
        title: "Become A Mentor",
        description: "Teach, Mentor, Create Impact"
    },
    {
        icons: <NotebookPen />,
        title: "Blogs",
        description: "Trending finance topics"
    },
    {
        icons: <UserCheck />,
        title: "Testimonials",
        description: "Why we do what we do"
    },
    {
        icons: <Fullscreen />,
        title: "Wall Of Fame",
        description: "Our Champions, Our pride"
    },
    {
        icons: <ShieldUser />,
        title: "Mentorship For Professionals",
        description: "Elevate your career with expert insights."
    },
    {
        icons: <ArrowDownToLine />,
        title: "Free Downloadable Resources",
        description: "Get free resources to help in your CA journey."
    }
]

export default function Header() {
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const MobileMenuItem = ({ items, title }: { items: any[], title: string }) => (
        <div className="space-y-2">
            {items.map((item, index) => (
                <a
                    key={index}
                    href="#"
                    className="block rounded-md p-3 hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                >
                    <div className="flex items-start gap-3">
                        {item.icons && (
                            <div className="flex items-center justify-center bg-gray-700 text-white p-2 rounded-full w-8 h-8 flex-shrink-0">
                                {item.icons}
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-sm">{item.title}</h3>
                            <p className="text-xs text-gray-600">{item.description}</p>
                        </div>
                    </div>
                </a>
            ))}
        </div>
    );

    return (
        <header className="bg-white shadow w-full sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <Link to="/" className="text-xl sm:text-2xl text-gray-800">
                        <span style={{ fontFamily: 'Monoton' }}>CA</span> MONK
                    </Link>
                </div>

                { /* Desktop Navigation */}
                <div className="hidden lg:block">
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger>Interview Prep</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[750px] grid-cols-2 gap-4 p-4">
                                        {interview.map((item, index) => (
                                            <NavigationMenuLink
                                                key={index}
                                                href="#"
                                                className="flex items-start rounded-md p-2 hover:bg-gray-100"
                                            >
                                                <div className="flex items-start gap-3 w-full">
                                                    {item.icons && (
                                                        <div className="flex items-center justify-center bg-gray-100 border border-black p-2 rounded-full w-10 h-10 flex-shrink-0">
                                                            {React.cloneElement(item.icons, { className: 'text-black' })}
                                                        </div>
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                        <p className="text-sm text-gray-600">{item.description}</p>
                                                    </div>
                                                </div>
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger>MasterClass</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[750px] grid-cols-2 gap-4 p-4">
                                        {masterclass.map((item, index) => (
                                            <NavigationMenuLink
                                                key={index}
                                                href="#"
                                                className="flex items-start rounded-md p-2 hover:bg-gray-100"
                                            >
                                                <div className="flex items-start gap-3 w-full">
                                                    {item.icons && (
                                                        <div className="flex items-center justify-center bg-gray-100 border border-black p-2 rounded-full w-10 h-10 flex-shrink-0">
                                                            {React.cloneElement(item.icons, { className: 'text-black' })}
                                                        </div>
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                        <p className="text-sm text-gray-600">{item.description}</p>
                                                    </div>
                                                </div>
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger>Upskill</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[700px] grid-cols-2 gap-4 p-4">
                                        {upskill.map((item, index) => (
                                            <NavigationMenuLink
                                                key={index}
                                                href="#"
                                                className="flex items-start rounded-md p-2 hover:bg-gray-100"
                                            >
                                                <div className="flex items-start gap-3 w-full">
                                                    {item.icons && (
                                                        <div className="flex items-center justify-center bg-gray-100 border border-black p-2 rounded-full w-10 h-10 flex-shrink-0">
                                                            {React.cloneElement(item.icons, { className: 'text-black' })}
                                                        </div>
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                        <p className="text-sm text-gray-600">{item.description}</p>
                                                    </div>
                                                </div>
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger>Tools</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[800px] grid-cols-2 gap-4 p-4">
                                        {tools.map((item, index) => (
                                            <NavigationMenuLink
                                                key={index}
                                                href="#"
                                                className="flex items-start rounded-md p-2 hover:bg-gray-100"
                                            >
                                                <div className="flex items-start gap-3 w-full">
                                                    {item.icons && (
                                                        <div className="flex items-center justify-center bg-gray-100 border border-black p-2 rounded-full w-10 h-10 flex-shrink-0">
                                                            {React.cloneElement(item.icons, { className: 'text-black' })}
                                                        </div>
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                        <p className="text-sm text-gray-600">{item.description}</p>
                                                    </div>
                                                </div>
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger>More</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[750px] grid-cols-2 gap-4 p-4">
                                        {more.map((item, index) => (
                                            <NavigationMenuLink
                                                key={index}
                                                href="#"
                                                className="flex items-start rounded-md p-2 hover:bg-gray-100"
                                            >
                                                <div className="flex items-start gap-3 w-full">
                                                    {item.icons && (
                                                        <div className="flex items-center justify-center bg-gray-100 border border-black p-2 rounded-full w-10 h-10 flex-shrink-0">
                                                            {React.cloneElement(item.icons, { className: 'text-black' })}
                                                        </div>
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                        <p className="text-sm text-gray-600">{item.description}</p>
                                                    </div>
                                                </div>
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                { /* Mobile Navigation */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <Button
                        variant="default"
                        className="cursor-pointer text-xs sm:text-sm px-3 sm:px-4"
                        onClick={() => setShowCreateDialog(true)}
                    >
                        <span className="hidden sm:inline">Create Blog</span>
                        <span className="sm:hidden">Create</span>
                    </Button>

                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="outline" size="icon">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-full sm:w-[400px] overflow-y-auto">
                            <SheetHeader>
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>
                            <div className="mt-6">
                                <Accordion type="single" collapsible className="w-full">
                                    <AccordionItem value="interview">
                                        <AccordionTrigger>Interview Prep</AccordionTrigger>
                                        <AccordionContent>
                                            <MobileMenuItem items={interview} title="Interview Prep" />
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="masterclass">
                                        <AccordionTrigger>MasterClass</AccordionTrigger>
                                        <AccordionContent>
                                            <MobileMenuItem items={masterclass} title="MasterClass" />
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="upskill">
                                        <AccordionTrigger>Upskill</AccordionTrigger>
                                        <AccordionContent>
                                            <MobileMenuItem items={upskill} title="Upskill" />
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="tools">
                                        <AccordionTrigger>Tools</AccordionTrigger>
                                        <AccordionContent>
                                            <MobileMenuItem items={tools} title="Tools" />
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="more">
                                        <AccordionTrigger>More</AccordionTrigger>
                                        <AccordionContent>
                                            <MobileMenuItem items={more} title="More" />
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            </div>
                        </SheetContent>
                    </Sheet>

                    {showCreateDialog && <CreateBlog onClose={() => setShowCreateDialog(false)} />}
                </div>
            </div>
        </header>
    );
}
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Linkedin, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Facebook", icon: Facebook, href: "#" }
]

const interviewPrepLinks = [
    { name: "Interview Preparation Workshop", href: "#" },
    { name: "Articleship Training Workshop", href: "#" },
    { name: "CA Monk Placement Drive", href: "#" },
    { name: "Company Guides", href: "#" },
    { name: "Aptitude Test", href: "#" },
    { name: "Free Resources", href: "#" }
]

const masterclassLinks = [
    { name: "Statutory Audit", href: "#" },
    { name: "Finance", href: "#" },
    { name: "Direct Tax", href: "#" },
    { name: "Investment Banking", href: "#" },
    { name: "Management Consulting", href: "#" }
]

const upskillLinks = [
    { name: "Excel Mastery", href: "#" },
    { name: "Financial Modeling", href: "#" },
    { name: "Alteryx Fox Data Analysis", href: "#" },
    { name: "Python For Finance", href: "#" },
    { name: "SAP FICO", href: "#" },
    { name: "Tableau", href: "#" }
]

const popularArticlesLinks = [
    { name: "Crush interviews with 8 tricks", href: "#" },
    { name: "16 questions Big 4 asks", href: "#" },
    { name: "How Analytics Empowers CAs", href: "#" },
    { name: "Mentorship is vital for CAs", href: "#" },
    { name: "Digital Marketing For CAs", href: "#" }
]

const partnershipLinks = [
    { name: "Hire From CA Monk", href: "#" },
    { name: "Become A Mentor", href: "#" },
    { name: "Careers @ CA Monk", href: "#" }
]

const mentorshipLinks = [
    { name: "1:1 Mentorship", href: "#" },
    { name: "Student Mentorship", href: "#" },
    { name: "Resume Review", href: "#" },
    { name: "Mock Interview", href: "#" },
    { name: "Events", href: "#" }
]

const toolsLinks = [
    { name: "Resume Builder", href: "#" },
    { name: "Resume Scorer", href: "#" },
    { name: "Versant Test", href: "#" },
    { name: "Typing Test", href: "#" },
    { name: "AI Interview Bot", href: "#" },
    { name: "Articleship Scorer", href: "#" },
    { name: "Salary Estimator", href: "#" }
]

const resourcesLinks = [
    { name: "Free Resources", href: "#" },
    { name: "Finance Jobs", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Testimonials", href: "#" },
    { name: "Wall Of Fame", href: "#" },
    { name: "Verify Certificate", href: "#" }

]

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800 text-sm">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <Link to="/" className="text-3xl text-white tracking-tight mb-4 inline-block">
                                <span style={{ fontFamily: 'Monoton' }}>CA</span> MONK
                            </Link>
                            <p className="text-gray-400 leading-relaxed max-w-sm">
                                Join 50,000+ finance professionals. Get the latest trends, interview preparation tips, and upskilling resources directly from the experts.
                            </p>
                        </div>

                        <div className="pt-2">
                            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
                            <div className="flex space-x-4">
                                {socialLinks.map((link) => {
                                    const Icon = link.icon;
                                    return (
                                        <Button variant="ghost" size="icon" className="rounded-lg bg-gray-800 hover:bg-white hover:text-gray-900 text-gray-400">
                                            <Icon className="w-8h-8" />
                                        </Button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Interview Prep</h3>
                        <ul className="space-y-2.5">
                            {interviewPrepLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Masterclass</h3>
                        <ul className="space-y-2.5">
                            {masterclassLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">UpSkill</h3>
                        <ul className="space-y-2.5">
                            {upskillLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Popular Articles</h3>
                        <ul className="space-y-2.5">
                            {popularArticlesLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Partnership</h3>
                        <ul className="space-y-2.5">
                            {partnershipLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Mentorship</h3>
                        <ul className="space-y-2.5">
                            {mentorshipLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Tools</h3>
                        <ul className="space-y-2.5">
                            {toolsLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-base">Resources</h3>
                        <ul className="space-y-2.5">
                            {resourcesLinks.map((link) => (
                                <li key={link.name}><a href={link.href} className="hover:underline hover:text-bold transition-colors duration-200">{link.name}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mb-16 p-8 bg-gray-800/50 rounded-2xl border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-bold text-white mb-2">Subscribe to our Newsletter</h3>
                        <p className="text-gray-400">Join our community to receive updates, exclusive offers, and more.</p>
                    </div>
                    <form className="flex w-full md:w-auto gap-3" onSubmit={(e) => e.preventDefault()}>
                        <div className="relative w-full md:w-72">
                            <Mail className="absolute left-3.5 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="pl-10 h-11 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus-visible:ring-emerald-500 rounded-lg"
                            />
                        </div>
                        <Button type="submit" className="h-11 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-lg shadow-emerald-900/20 cursor-pointer">
                            Subscribe
                        </Button>
                    </form>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {currentYear} CA Monk. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

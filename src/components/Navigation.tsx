import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Plus, School } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <GraduationCap className="h-6 w-6" />
            EduVista Directory
          </Link>
          
          <div className="flex items-center gap-4">
            <Button 
              variant={location.pathname === "/schools" ? "default" : "ghost"}
              asChild
            >
              <Link to="/schools" className="flex items-center gap-2">
                <School className="h-4 w-4" />
                Browse Schools
              </Link>
            </Button>
            
            <Button 
              variant={location.pathname === "/add-school" ? "default" : "outline"}
              asChild
            >
              <Link to="/add-school" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add School
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
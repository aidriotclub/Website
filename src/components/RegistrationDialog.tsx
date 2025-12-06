import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import qrCode from "@/assets/registration-qr.jpg";

interface RegistrationDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const REGISTRATION_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSdTkLJfHV_egaiza1t7aeNy-M7wX2AnREvAW-l-4AGbBYSPeg/viewform";

export default function RegistrationDialog({ isOpen, onClose }: RegistrationDialogProps) {
  const handleRegisterClick = () => {
    window.open(REGISTRATION_LINK, "_blank");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Register for AIDRIOT</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-6 py-4">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Scan the QR code or click the button below to register
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <img 
              src={qrCode} 
              alt="Registration QR Code" 
              className="w-64 h-64 object-contain"
            />
          </div>

          <Button 
            onClick={handleRegisterClick}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-smooth"
            size="lg"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open Registration Form
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            You will be redirected to Google Forms
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

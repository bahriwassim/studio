'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useContactModal } from '@/hooks/use-contact-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function ContactForm() {
  const { isOpen, setIsOpen } = useContactModal();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-sm border-border">
        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl text-primary">Réservez votre démo</DialogTitle>
          <DialogDescription>
            Laissez-nous vos coordonnées et nous vous contacterons.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-8 py-4">
          <div className="relative">
            <Input id="name" placeholder=" " className="peer"/>
            <Label htmlFor="name" className="absolute left-3 top-2.5 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary">
              Nom complet
            </Label>
          </div>
          <div className="relative">
            <Input id="email" type="email" placeholder=" " className="peer"/>
             <Label htmlFor="email" className="absolute left-3 top-2.5 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary">
              Adresse email
            </Label>
          </div>
          <div className="relative">
            <Textarea id="message" placeholder=" " className="peer min-h-[100px]"/>
            <Label htmlFor="message" className="absolute left-3 top-2.5 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary">
              Parlez-nous de votre événement...
            </Label>
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" variant="default" className="w-full">Envoyer</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

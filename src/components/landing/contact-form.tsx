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
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-lg border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Réservez votre démo</DialogTitle>
          <DialogDescription>
            Laissez-nous vos coordonnées et nous vous contacterons pour planifier une démonstration.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nom
            </Label>
            <Input id="name" placeholder="Votre nom complet" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input id="email" type="email" placeholder="Votre adresse email" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="message" className="text-right">
              Message
            </Label>
            <Textarea id="message" placeholder="Parlez-nous de votre événement..." className="col-span-3" />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" variant="default">Envoyer</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

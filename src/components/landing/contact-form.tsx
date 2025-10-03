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
      <DialogContent className="sm:max-w-[425px] bg-background/90 backdrop-blur-lg border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Réservez votre démo</DialogTitle>
          <DialogDescription>
            Laissez-nous vos coordonnées et nous vous contacterons pour planifier une démonstration.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-1 items-center gap-2">
            <Label htmlFor="name">
              Nom
            </Label>
            <Input id="name" placeholder="Votre nom complet" />
          </div>
          <div className="grid grid-cols-1 items-center gap-2">
            <Label htmlFor="email">
              Email
            </Label>
            <Input id="email" type="email" placeholder="Votre adresse email" />
          </div>
          <div className="grid grid-cols-1 items-center gap-2">
            <Label htmlFor="message">
              Message
            </Label>
            <Textarea id="message" placeholder="Parlez-nous de votre événement..." />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" variant="default">Envoyer</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";

const formSchema = z.object({
  name: z.string().min(2, "Inserisci il tuo nome."),
  email: z.string().email("Inserisci un indirizzo email valido."),
  message: z
    .string()
    .min(10, "Scrivi qualche dettaglio in più (almeno 10 caratteri)."),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    const subject = `Richiesta informazioni da ${data.name}`;
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${site.contacts.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <Label htmlFor="name">Nome</Label>
        <Input id="name" className="mt-2" {...register("name")} />
        {errors.name && (
          <p className="mt-1.5 text-xs text-terracotta">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" className="mt-2" {...register("email")} />
        {errors.email && (
          <p className="mt-1.5 text-xs text-terracotta">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="message">Messaggio</Label>
        <Textarea id="message" className="mt-2" {...register("message")} />
        {errors.message && (
          <p className="mt-1.5 text-xs text-terracotta">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="terracotta" className="w-full">
        <Send className="h-4 w-4" />
        Invia via email
      </Button>

      {isSubmitSuccessful && (
        <p className="text-xs text-lemon-leaf-dark">
          Si è aperto il tuo programma di posta con il messaggio pronto da
          inviare.
        </p>
      )}
    </form>
  );
}

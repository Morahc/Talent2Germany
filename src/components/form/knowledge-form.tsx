import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  createKnowledgeInputSchema,
  useCreateKnowledge,
  type CreateKnowledgeInput,
} from "@/api/create-knowledge";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Image } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { useUpdateKnowledge } from "@/api/update-knowledge";
import type { Knowledge } from "@/types";
import { useState } from "react";

type KnowledgeFormProps = { initialData?: Knowledge };

export default function KnowledgeForm(props: KnowledgeFormProps) {
  const navigate = useNavigate();

  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("");

  const form = useForm<CreateKnowledgeInput>({
    resolver: zodResolver(createKnowledgeInputSchema),
    defaultValues: props.initialData
      ? props.initialData
      : {
          title: "",
          description: "",
        },
  });

  const { mutate: createKnowledge } = useCreateKnowledge();
  const { mutate: updateKnowledge } = useUpdateKnowledge();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
  };

  function onSubmit(payload: CreateKnowledgeInput) {
    if (props.initialData) {
      updateKnowledge(
        { id: props.initialData.id, payload },
        {
          onSuccess: () => {
            navigate({ to: "/" });
          },
        }
      );
    } else {
      createKnowledge(payload, {
        onSuccess: () => {
          navigate({ to: "/" });
        },
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full max-w-2xl mx-auto">
        <div className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Knowledge Title</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Write description" rows={8} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="image"
            render={({ field: { onChange, ...rest } }) => (
              <FormItem>
                <FormLabel className="flex flex-col items-start">
                  <p>Image (Optional)</p>
                  <div className="rounded border h-48 flex items-center justify-center w-full">
                    <Image className="text-muted-foreground" />
                    {preview && (
                      <img src={preview} alt="Preview" className="absolute h-48 object-contain" />
                    )}
                  </div>
                  {fileName && <p className="text-sm text-muted-foreground">{fileName}</p>}
                </FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    hidden
                    {...rest}
                    onChange={handleImageChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit">{props.initialData ? "Save Changes" : "Create"}</Button>
      </form>
    </Form>
  );
}

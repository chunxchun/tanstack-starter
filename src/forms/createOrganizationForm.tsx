import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import type { User } from "better-auth";
import { useState } from "react";

export function CreateOrganizationForm({ user }: { user: User | null }) {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      slug: "",
      logo: null,
      // userId:
      keepCurrentActiveOrganization: true,
    },
    onSubmit: async (values) => {
      try {
        if (!user) {
          // Handle the case when there is no user in the session
          return;
        }
        const userId = user.id;
        console.log("user id", userId);
        const { data, error } = await authClient.organization.create({
          name: values.value.name,
          slug: values.value.slug,
          userId: userId,
          keepCurrentActiveOrganization:
            values.value.keepCurrentActiveOrganization,
        });

        if (error) {
          console.error("Error creating organization:", error);
          toast.error("Failed to create organization.");
          return;
        }
        toast.success(
          `Organization created successfully!, ${JSON.stringify(data)}`,
        );
      } catch (error) {
        console.error("Error creating organization:", error);
        toast.error("Failed to create organization.");
      }
    },
  });

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Create Organization</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="create-organization-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="name">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>{field.name}</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Organization Name"
                  />
                </Field>
              )}
            </form.Field>

            <form.Field name="slug">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>{field.name}</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Organization Slug"
                  />
                </Field>
              )}
            </form.Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="create-organization-form">
            Create
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}

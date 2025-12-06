import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const registrationSchema = z.object({
  teamName: z.string().trim().min(3, "Team name must be at least 3 characters").max(50, "Team name must be less than 50 characters"),
  leaderName: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  leaderRegisterNumber: z.string().trim().min(5, "Register number must be at least 5 characters").max(20, "Register number must be less than 20 characters"),
  leaderPhone: z.string().trim().regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),
  leaderDepartment: z.string().trim().min(2, "Department must be at least 2 characters").max(50, "Department must be less than 50 characters"),
  leaderBranch: z.string().trim().min(2, "Branch must be at least 2 characters").max(50, "Branch must be less than 50 characters"),
  member1Name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  member1RegisterNumber: z.string().trim().min(5, "Register number must be at least 5 characters").max(20, "Register number must be less than 20 characters"),
  member1Department: z.string().trim().min(2, "Department must be at least 2 characters").max(50, "Department must be less than 50 characters"),
  member1Branch: z.string().trim().min(2, "Branch must be at least 2 characters").max(50, "Branch must be less than 50 characters"),
  member2Name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  member2RegisterNumber: z.string().trim().min(5, "Register number must be at least 5 characters").max(20, "Register number must be less than 20 characters"),
  member2Department: z.string().trim().min(2, "Department must be at least 2 characters").max(50, "Department must be less than 50 characters"),
  member2Branch: z.string().trim().min(2, "Branch must be at least 2 characters").max(50, "Branch must be less than 50 characters"),
  member3Name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  member3RegisterNumber: z.string().trim().min(5, "Register number must be at least 5 characters").max(20, "Register number must be less than 20 characters"),
  member3Department: z.string().trim().min(2, "Department must be at least 2 characters").max(50, "Department must be less than 50 characters"),
  member3Branch: z.string().trim().min(2, "Branch must be at least 2 characters").max(50, "Branch must be less than 50 characters"),
  member4Name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  member4RegisterNumber: z.string().trim().min(5, "Register number must be at least 5 characters").max(20, "Register number must be less than 20 characters"),
  member4Department: z.string().trim().min(2, "Department must be at least 2 characters").max(50, "Department must be less than 50 characters"),
  member4Branch: z.string().trim().min(2, "Branch must be at least 2 characters").max(50, "Branch must be less than 50 characters"),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function Register() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    console.log("Registration data:", data);

    try {
      // TODO: Send to webhook or email service
      // For now, just simulate submission
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: "Registration Successful!",
        description: `Team "${data.teamName}" has been registered successfully. We'll contact you soon!`,
      });

      reset();
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div>
      
      <Navbar />
      
      <main className="pt-24 pb-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Team Registration
            </h1>
            <p className="text-gray-300 text-lg">
              Register your team for AIDRIOTX 2025 - All Events Access
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Limited to 25 teams only | All technical and non-technical events and workshops included
            </p>
          </div>

          <Card className="shadow-2xl bg-gray-800/90 backdrop-blur-lg border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Registration Form</CardTitle>
              <CardDescription className="text-gray-300">
                Fill in all the details carefully. Each team must have 5 members (1 leader + 4 members). All members must be from the same college.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Team Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b border-gray-600 pb-2 text-white">Team Details</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="teamName" className="text-white">Team Name *</Label>
                    <Input
                      id="teamName"
                      {...register("teamName")}
                      placeholder="Enter your team name"
                    />
                    {errors.teamName && (
                      <p className="text-sm text-destructive">{errors.teamName.message}</p>
                    )}
                  </div>
                </div>

                {/* Team Leader */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b border-gray-600 pb-2 text-white">Team Leader Details</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="leaderName" className="text-white">Name *</Label>
                      <Input
                        id="leaderName"
                        {...register("leaderName")}
                        placeholder="Full name"
                      />
                      {errors.leaderName && (
                        <p className="text-sm text-destructive">{errors.leaderName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="leaderRegisterNumber" className="text-white">Register Number *</Label>
                      <Input
                        id="leaderRegisterNumber"
                        {...register("leaderRegisterNumber")}
                        placeholder="Register number"
                      />
                      {errors.leaderRegisterNumber && (
                        <p className="text-sm text-destructive">{errors.leaderRegisterNumber.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="leaderPhone" className="text-white">Phone Number *</Label>
                      <Input
                        id="leaderPhone"
                        {...register("leaderPhone")}
                        placeholder="10-digit number"
                      />
                      {errors.leaderPhone && (
                        <p className="text-sm text-destructive">{errors.leaderPhone.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="leaderDepartment" className="text-white">Department *</Label>
                      <Input
                        id="leaderDepartment"
                        {...register("leaderDepartment")}
                        placeholder="Department"
                      />
                      {errors.leaderDepartment && (
                        <p className="text-sm text-destructive">{errors.leaderDepartment.message}</p>
                      )}
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="leaderBranch" className="text-white">Branch *</Label>
                      <Input
                        id="leaderBranch"
                        {...register("leaderBranch")}
                        placeholder="Branch"
                      />
                      {errors.leaderBranch && (
                        <p className="text-sm text-destructive">{errors.leaderBranch.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Team Members */}
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="space-y-4">
                    <h3 className="text-lg font-semibold border-b border-gray-600 pb-2 text-white">Member {num} Details</h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`member${num}Name`} className="text-white">Name *</Label>
                        <Input
                          id={`member${num}Name`}
                          {...register(`member${num}Name` as any)}
                          placeholder="Full name"
                        />
                        {errors[`member${num}Name` as keyof typeof errors] && (
                          <p className="text-sm text-destructive">
                            {errors[`member${num}Name` as keyof typeof errors]?.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`member${num}RegisterNumber`} className="text-white">Register Number *</Label>
                        <Input
                          id={`member${num}RegisterNumber`}
                          {...register(`member${num}RegisterNumber` as any)}
                          placeholder="Register number"
                        />
                        {errors[`member${num}RegisterNumber` as keyof typeof errors] && (
                          <p className="text-sm text-destructive">
                            {errors[`member${num}RegisterNumber` as keyof typeof errors]?.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`member${num}Department`} className="text-white">Department *</Label>
                        <Input
                          id={`member${num}Department`}
                          {...register(`member${num}Department` as any)}
                          placeholder="Department"
                        />
                        {errors[`member${num}Department` as keyof typeof errors] && (
                          <p className="text-sm text-destructive">
                            {errors[`member${num}Department` as keyof typeof errors]?.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`member${num}Branch`} className="text-white">Branch *</Label>
                        <Input
                          id={`member${num}Branch`}
                          {...register(`member${num}Branch` as any)}
                          placeholder="Branch"
                        />
                        {errors[`member${num}Branch` as keyof typeof errors] && (
                          <p className="text-sm text-destructive">
                            {errors[`member${num}Branch` as keyof typeof errors]?.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-4 flex gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? "Submitting..." : "Register Team"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/")}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}

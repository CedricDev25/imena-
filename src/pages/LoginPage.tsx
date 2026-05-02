import { 
  Box, 
  Button, 
  Container, 
  Field, 
  Heading, 
  Input, 
  Stack, 
  Text, 
  VStack, 
  HStack,
  Link,
  Icon,
  Separator
} from "@chakra-ui/react";
import * as React from "react";
import { useState } from "react";
import { User } from "../types";
import { CreditCard } from "lucide-react";

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin({
        id: "user_1",
        email: email,
        name: isLogin ? "Business Owner" : name || "New Member",
      });
    }
  };

  return (
    <Box 
      minH="100vh" 
      display="flex" 
      alignItems="center" 
      justifyContent="center" 
      bg="gray.50"
      p={4}
    >
      <Container maxW="md">
        <VStack gap={8} align="stretch">
          <VStack gap={2} align="center">
            <Box bg="brand.500" p={4} borderRadius="2xl" color="white" mb={2}>
              <CreditCard size={40} />
            </Box>
            <Heading size="2xl" color="brand.500" fontWeight="bold">
              FinAI Coach
            </Heading>
            <Text color="gray.500">by Cyber Knights</Text>
          </VStack>

          <Box bg="white" p={8} borderRadius="xl" boxShadow="xl">
            <form onSubmit={handleSubmit}>
              <Stack gap={4}>
                <Heading size="lg" mb={2} textAlign="center">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </Heading>
                
                {!isLogin && (
                  <Field.Root>
                    <Field.Label>Full Name</Field.Label>
                    <Input 
                      placeholder="Enter your name" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </Field.Root>
                )}

                <Field.Root>
                  <Field.Label>Email Address</Field.Label>
                  <Input 
                    type="email" 
                    placeholder="name@business.rw" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label>Password</Field.Label>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Field.Root>

                <Button 
                  type="submit" 
                  bg="brand.500" 
                  color="white" 
                  size="lg" 
                  mt={4}
                  _hover={{ bg: "brand.600" }}
                >
                  {isLogin ? "Sign In" : "Sign Up"}
                </Button>

                <Separator my={4} />

                <Text textAlign="center" color="gray.600">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <Button 
                    variant="link" 
                    color="brand.500" 
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    {isLogin ? "Sign Up" : "Log In"}
                  </Button>
                </Text>
              </Stack>
            </form>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}

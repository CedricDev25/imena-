import { 
  Box, 
  Button, 
  Flex, 
  HStack, 
  Heading, 
  Input, 
  Text, 
  VStack, 
  Avatar,
  Card,
  Spinner,
  IconButton,
  Icon,
  Badge,
} from "@chakra-ui/react";
import { Send, Bot, User as UserIcon, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { getAICoachResponse } from "../services/gemini";
import { MOCK_TRANSACTIONS } from "../constants";

export default function AICoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Muraho! I'm your FinAI Coach. I've analyzed your recent business data. You've made FRw 470,000 in net profit so far. How can I help you grow even further today?",
      timestamp: Date.now(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await getAICoachResponse(input, messages, MOCK_TRANSACTIONS);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please check your internet or try again later.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <VStack align="stretch" height="calc(100vh - 120px)" gap={4}>
      <HStack justify="space-between" align="center">
        <Box>
          <Heading size="xl">AI Financial Coach</Heading>
          <Text color="gray.500">Your personal advisor for Rwandan business growth.</Text>
        </Box>
        <Badge variant="surface" colorPalette="blue" size="lg" borderRadius="full" px={3} py={1}>
          <HStack gap={2}>
            <Sparkles size={14} />
            <Text fontSize="xs" fontWeight="bold">SMART AI ACTIVE</Text>
          </HStack>
        </Badge>
      </HStack>

      <Card.Root flex="1" overflow="hidden" boxShadow="sm" display="flex" flexDirection="column" bg="white">
        <Box flex="1" overflowY="auto" p={6} display="flex" flexDirection="column" gap={6}>
          {messages.map((msg) => (
            <Flex 
              key={msg.id} 
              justify={msg.role === 'user' ? 'flex-end' : 'flex-start'}
              gap={3}
            >
              {msg.role === 'assistant' && (
                <Box bg="brand.500" color="white" p={2} borderRadius="full" height="fit-content">
                  <Bot size={20} />
                </Box>
              )}
              <Box 
                maxW="80%" 
                bg={msg.role === 'user' ? 'brand.500' : 'gray.100'} 
                color={msg.role === 'user' ? 'white' : 'gray.800'}
                p={4} 
                borderRadius="2xl"
                borderBottomRightRadius={msg.role === 'user' ? '4px' : '2xl'}
                borderBottomLeftRadius={msg.role === 'assistant' ? '4px' : '2xl'}
                boxShadow="sm"
              >
                <Text fontSize="md" lineHeight="tall">{msg.content}</Text>
                <Text 
                  fontSize="2xs" 
                  mt={2} 
                  opacity={0.6} 
                  textAlign={msg.role === 'user' ? 'right' : 'left'}
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </Box>
              {msg.role === 'user' && (
                <Box bg="gray.200" color="gray.600" p={2} borderRadius="full" height="fit-content">
                  <UserIcon size={20} />
                </Box>
              )}
            </Flex>
          ))}
          {isLoading && (
            <Flex justify="flex-start" gap={3}>
              <Box bg="brand.500" color="white" p={2} borderRadius="full">
                <Bot size={20} />
              </Box>
              <Box bg="gray.100" p={4} borderRadius="2xl" borderBottomLeftRadius="4px">
                <HStack gap={2}>
                  <Spinner size="xs" color="brand.500" />
                  <Text fontSize="sm" color="gray.500">Coach is thinking...</Text>
                </HStack>
              </Box>
            </Flex>
          )}
          <div ref={messagesEndRef} />
        </Box>

        <Box p={4} borderTopWidth="1px" bg="white">
          <HStack gap={3}>
            <Input 
              placeholder="Ask about your business... (e.g., 'How can I save on logistics?')" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              size="lg"
              borderRadius="xl"
              bg="gray.50"
            />
            <Button 
              bg="brand.500" 
              color="white" 
              onClick={handleSend} 
              size="lg"
              borderRadius="xl"
              px={6}
              _disabled={{ opacity: 0.7 }}
            >
              <Send size={20} />
            </Button>
          </HStack>
          <Text fontSize="xs" color="gray.400" mt={2} textAlign="center">
            AI can make mistakes. Check important financial decisions with a professional.
          </Text>
        </Box>
      </Card.Root>
    </VStack>
  );
}

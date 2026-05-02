import { 
  Box, 
  Button, 
  Card, 
  Heading, 
  Input, 
  Text, 
  VStack, 
  HStack,
  Progress,
  SimpleGrid,
  Badge,
  Field,
  List,
  Icon,
} from "@chakra-ui/react";
import { 
  Target, 
  Trophy, 
  Lightbulb, 
  ChevronRight, 
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "../constants";

export default function ProfitGoalsPage() {
  const [goal, setGoal] = useState(500000);
  const currentProfit = 470000;
  const progress = Math.min((currentProfit / goal) * 100, 100);
  const remaining = Math.max(goal - currentProfit, 0);

  const tips = [
    { title: "Optimize Inventory", description: "Your supplies cost is high. Negotiate a 5% discount with your top vendor." },
    { title: "Boost Sales", description: "Run a 'Muraho' weekend special to increase foot traffic by an estimated 15%." },
    { title: "Cut Utilities", description: "Switching to LED lighting could save you FRw 15,000 monthly." },
    { title: "Upsell", description: "Offer a small discount on bundled services to increase Average Order Value." },
  ];

  return (
    <VStack align="stretch" gap={8}>
      <Box>
        <Heading size="xl">Profit Goals</Heading>
        <Text color="gray.500">Set targets and track your progress toward business freedom.</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap={8}>
        <Card.Root lg={{ gridColumn: 'span 2' }} boxShadow="sm">
          <Card.Header>
            <HStack gap={3}>
              <Box color="brand.500"><Target size={24} /></Box>
              <Heading size="md">Monthly Profit Target</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="stretch" gap={8}>
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontWeight="medium">Current Profit: <Text as="span" color="green.600">{formatCurrency(currentProfit)}</Text></Text>
                  <Text fontWeight="medium">Goal: <Text as="span" color="brand.500">{formatCurrency(goal)}</Text></Text>
                </HStack>
                <Box position="relative" pt={2} pb={6}>
                  <Progress.Root value={progress} size="lg" colorPalette="blue" borderRadius="full">
                    <Progress.Track bg="gray.100">
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </Box>
                <Text fontSize="sm" color="gray.600" textAlign="center" fontWeight="bold">
                  {progress < 100 
                    ? `You need ${formatCurrency(remaining)} more to reach your goal this month!`
                    : "Congratulations! You've reached your monthly goal! 🎉"}
                </Text>
              </Box>

              <Field.Root>
                <Field.Label fontWeight="bold">Update Monthly Target (RWF)</Field.Label>
                <HStack gap={4} mt={2}>
                  <Input 
                    type="number" 
                    value={goal} 
                    onChange={(e) => setGoal(Number(e.target.value))}
                    size="lg"
                    flex="1"
                  />
                  <Button bg="brand.500" color="white" size="lg" px={8}>Set New Goal</Button>
                </HStack>
              </Field.Root>
            </VStack>
          </Card.Body>
        </Card.Root>

        <VStack align="stretch" gap={6}>
          <Card.Root bg="brand.500" color="white" boxShadow="sm">
            <Card.Body p={6}>
              <VStack align="center" gap={3}>
                <Box p={3} bg="white/20" borderRadius="full">
                  <Trophy size={32} />
                </Box>
                <Text fontWeight="bold">Current Streak</Text>
                <Heading size="3xl">3 Months</Heading>
                <Text fontSize="sm" opacity={0.8}>Meeting goals consistently!</Text>
              </VStack>
            </Card.Body>
          </Card.Root>

          <Card.Root variant="outline">
            <Card.Body p={6}>
              <HStack gap={3} mb={4}>
                <AlertCircle size={20} color="#E53E3E" />
                <Text fontWeight="bold" color="red.600">Risk Alert</Text>
              </HStack>
              <Text fontSize="sm" color="gray.600">
                Operating expenses are 5% higher than typical for this point in the month. Watch your "Supplies" budget.
              </Text>
            </Card.Body>
          </Card.Root>
        </VStack>
      </SimpleGrid>

      <Heading size="lg" mt={4}>AI-Generated Growth Tips</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
        {tips.map((tip, index) => (
          <Card.Root key={index} variant="subtle" boxShadow="xs" _hover={{ boxShadow: 'md', transform: 'translateY(-2px)' }} transition="all 0.2s">
            <Card.Body>
              <HStack gap={4} align="flex-start">
                <Box p={3} bg="blue.50" color="brand.500" borderRadius="lg">
                  <Lightbulb size={24} />
                </Box>
                <Box>
                  <Text fontWeight="bold" fontSize="lg" mb={1}>{tip.title}</Text>
                  <Text fontSize="sm" color="gray.600">{tip.description}</Text>
                  <Button variant="link" color="brand.500" size="sm" mt={3} height="auto" p={0}>
                    See implementation plan <ChevronRight size={14} />
                  </Button>
                </Box>
              </HStack>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </VStack>
  );
}

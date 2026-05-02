import { 
  Box, 
  SimpleGrid, 
  Text, 
  VStack, 
  Heading, 
  HStack,
  Table,
  Badge,
  Card,
  Icon,
  Button,
} from "@chakra-ui/react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieChartIcon,
  ArrowRight
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from "recharts";
import { MOCK_TRANSACTIONS, MONTHLY_DATA, formatCurrency } from "../constants";
import { TransactionType } from "../types";
import { useColorModeValue } from "../components/ui/color-mode";

// Custom Stat Component for v3 compatibility
const StatRoot = (props: any) => (
  <Box 
    bg={useColorModeValue("white", "whiteAlpha.100")} 
    p={5} 
    shadow="sm" 
    borderRadius="lg" 
    borderWidth="1px"
    borderColor={useColorModeValue("gray.200", "gray.700")}
    {...props} 
  />
);
const StatLabel = (props: any) => <Text fontSize="sm" color="gray.500" fontWeight="medium" mb={1} {...props} />;
const StatNumber = (props: any) => <Heading size="lg" fontWeight="bold" {...props} />;
const StatHelpText = (props: any) => <Text fontSize="xs" mt={1} {...props} />;

export default function DashboardPage() {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <VStack align="stretch" gap={8}>
      <Box>
        <Heading fontSize="2xl" fontWeight="bold" mb={1}>Habari Business Dashboard</Heading>
        <Text color="gray.500">Welcome back! Here is your performance overview.</Text>
      </Box>

      {/* Stats Cards Section */}
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={5}>
        <StatRoot>
          <StatLabel>Total Revenue</StatLabel>
          <StatNumber>{formatCurrency(1250000)}</StatNumber>
          <StatHelpText color="green.500">+12% this month</StatHelpText>
        </StatRoot>

        <StatRoot>
          <StatLabel>Total Expenses</StatLabel>
          <StatNumber>{formatCurrency(780000)}</StatNumber>
          <StatHelpText color="red.500">-5% this month</StatHelpText>
        </StatRoot>

        <StatRoot>
          <StatLabel>Net Profit</StatLabel>
          <StatNumber>{formatCurrency(470000)}</StatNumber>
          <StatHelpText color="brand.500">Growing</StatHelpText>
        </StatRoot>

        <StatRoot>
          <StatLabel>Profit Margin</StatLabel>
          <StatNumber>37.6%</StatNumber>
          <StatHelpText color="purple.500">Stable</StatHelpText>
        </StatRoot>
      </SimpleGrid>

      {/* Chart Section */}
      <Box bg={cardBg} p={6} shadow="sm" borderRadius="lg" borderWidth="1px" borderColor={useColorModeValue("gray.200", "gray.700")}>
        <HStack justify="space-between" mb={6}>
          <Text fontSize="lg" fontWeight="bold">Revenue vs Expenses</Text>
          <HStack gap={4}>
            <HStack gap={2}><Box w={3} h={3} bg="brand.500" borderRadius="full" /><Text fontSize="xs">Revenue</Text></HStack>
            <HStack gap={2}><Box w={3} h={3} bg="red.500" borderRadius="full" /><Text fontSize="xs">Expenses</Text></HStack>
          </HStack>
        </HStack>
        <Box height="300px">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MONTHLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={useColorModeValue("#eee", "#333")} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: useColorModeValue('#666', '#aaa') }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: useColorModeValue('#666', '#aaa') }} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  backgroundColor: useColorModeValue('white', '#2d3748')
                }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#1565C0" 
                strokeWidth={4} 
                dot={{ r: 4, fill: '#1565C0', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#e53e3e" 
                strokeWidth={4} 
                dot={{ r: 4, fill: '#e53e3e', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Box>

      {/* Recent Transactions Table */}
      <Card.Root variant="outline" overflow="hidden">
        <Card.Header display="flex" justifyContent="space-between" alignItems="center">
          <Heading size="md">Recent Transactions</Heading>
          <Button variant="ghost" size="sm" color="brand.500">View All <ArrowRight size={16} /></Button>
        </Card.Header>
        <Box overflowX="auto">
          <Table.Root size="md">
            <Table.Header>
              <Table.Row bg={useColorModeValue("gray.50", "whiteAlpha.50")}>
                <Table.ColumnHeader>Date</Table.ColumnHeader>
                <Table.ColumnHeader>Description</Table.ColumnHeader>
                <Table.ColumnHeader>Category</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="right">Amount</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="center">Type</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {MOCK_TRANSACTIONS.slice(0, 5).map((tx) => (
                <Table.Row key={tx.id}>
                  <Table.Cell>{tx.date}</Table.Cell>
                  <Table.Cell fontWeight="medium">{tx.description}</Table.Cell>
                  <Table.Cell>{tx.category}</Table.Cell>
                  <Table.Cell textAlign="right" fontWeight="bold">
                    {formatCurrency(tx.amount)}
                  </Table.Cell>
                  <Table.Cell textAlign="center">
                    <Badge 
                      colorPalette={tx.type === TransactionType.INCOME ? "green" : "red"} 
                      variant="subtle"
                      borderRadius="full"
                      px={2}
                    >
                      {tx.type}
                    </Badge>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Card.Root>
    </VStack>
  );
}

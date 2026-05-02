import { 
  Box, 
  Button, 
  Card, 
  Heading, 
  Text, 
  VStack, 
  HStack,
  SimpleGrid,
  Separator,
  Icon,
  Flex
} from "@chakra-ui/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { 
  FileDown, 
  Printer, 
  Share2, 
  Info,
  TrendingUp,
  BrainCircuit
} from "lucide-react";
import { jsPDF } from "jspdf";
import { MOCK_TRANSACTIONS, MONTHLY_DATA, formatCurrency } from "../constants";
import { TransactionCategory, TransactionType } from "../types";
import { useColorModeValue } from "../components/ui/color-mode";

export default function ReportsPage() {
  const categoryData = Object.values(TransactionCategory).map(cat => {
    const total = MOCK_TRANSACTIONS
      .filter(t => t.category === cat)
      .reduce((sum, t) => sum + (t.type === TransactionType.INCOME ? t.amount : -t.amount), 0);
    return { name: cat, value: Math.abs(total) };
  }).filter(d => d.value > 0);

  const expenseByCategory = Object.values(TransactionCategory).map(cat => {
    const total = MOCK_TRANSACTIONS
      .filter(t => t.category === cat && t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat, value: total };
  }).filter(d => d.value > 0);

  const COLORS = ['#1565C0', '#42A5F5', '#66BB6A', '#FFA726', '#EF5350'];
  const summaryBg = useColorModeValue("blue.50", "blue.900/20");
  const stepBg = useColorModeValue("gray.50", "whiteAlpha.50");

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("FinAI Coach - Financial Report", 20, 20);
    doc.setFontSize(14);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
    doc.setFontSize(16);
    doc.text("Business Summary", 20, 50);
    doc.setFontSize(12);
    doc.text("Total Revenue: FRw 1,250,000", 20, 60);
    doc.text("Total Expenses: FRw 780,000", 20, 70);
    doc.text("Net Profit: FRw 470,000", 20, 80);
    doc.text("Profit Margin: 37.6%", 20, 90);

    doc.setFontSize(16);
    doc.text("AI Analysis", 20, 110);
    doc.setFontSize(12);
    const splitText = doc.splitTextToSize("Based on your data this month, your business is showing strong healthy signs. Your profit margin is above the Rwandan SME average of 25%. However, your supply costs are rising faster than your revenue. We recommend investigating bulk purchasing agreements for the coming quarter.", 170);
    doc.text(splitText, 20, 120);

    doc.save("FinAI_Report.pdf");
  };

  const handleExportCSV = () => {
    const headers = ["ID", "Type", "Category", "Amount (RWF)", "Date", "Description"];
    const rows = MOCK_TRANSACTIONS.map(tx => [
      tx.id,
      tx.type,
      tx.category,
      tx.amount,
      tx.date,
      `"${tx.description.replace(/"/g, '""')}"`
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `FinAI_Transactions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <VStack align="stretch" gap={8}>
      <Flex justify="space-between" align="center" wrap="wrap" gap={4}>
        <Box>
          <Heading size="xl">Financial Reports</Heading>
          <Text color="gray.500">Deep dive into your business analytics and AI insights.</Text>
        </Box>
        <HStack gap={3}>
          <Button variant="outline" leftIcon={<Printer size={18} />}>Print</Button>
          <Button variant="outline" leftIcon={<FileDown size={18} />} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button bg="brand.500" color="white" leftIcon={<FileDown size={18} />} onClick={handleExportPDF}>
            Export PDF
          </Button>
        </HStack>
      </Flex>

      <Card.Root boxShadow="sm">
        <Card.Body p={6} bg={summaryBg} borderRadius="lg">
          <HStack gap={4} align="flex-start">
            <Box p={3} bg="brand.500" color="white" borderRadius="full">
              <BrainCircuit size={24} />
            </Box>
            <Box>
              <Heading size="md" mb={2}>AI Executive Summary</Heading>
              <Text fontSize="md" color={useColorModeValue("blue.900", "blue.100")} lineHeight="tall">
                Based on your data this month, your business is showing healthy growth signs. 
                Your profit margin is <strong>37.6%</strong>, which is above the Rwandan SME average. 
                However, your "Supplies" expense is up 12% compared to last month. 
                Focus on reducing inventory overhead to push your profit past FRw 500k by next month.
              </Text>
            </Box>
          </HStack>
        </Card.Body>
      </Card.Root>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
        <Card.Root boxShadow="sm">
          <Card.Header pb={0}>
            <Heading size="md">Monthly Overview</Heading>
            <Text fontSize="sm" color="gray.500">Revenue vs Expense distribution</Text>
          </Card.Header>
          <Card.Body height="350px" pt={6}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={useColorModeValue("#eee", "#444")} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: useColorModeValue('#666', '#ccc')}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: useColorModeValue('#666', '#ccc')}} />
                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{backgroundColor: useColorModeValue('#fff', '#222'), border: 'none'}} />
                <Legend />
                <Bar dataKey="revenue" fill="#1565C0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#E53E3E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card.Body>
        </Card.Root>

        <Card.Root boxShadow="sm">
          <Card.Header pb={0}>
            <Heading size="md">Expense Breakdown</Heading>
            <Text fontSize="sm" color="gray.500">Spending by category</Text>
          </Card.Header>
          <Card.Body height="350px" display="flex" alignItems="center" justifyContent="center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: useColorModeValue('#fff', '#222'), border: 'none'}} />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Card.Root boxShadow="sm">
        <Card.Header>
          <Heading size="md">Next Steps Analysis</Heading>
        </Card.Header>
        <Card.Body>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
            <VStack align="stretch" p={4} bg={stepBg} borderRadius="lg" borderLeftWidth="4px" borderLeftColor="green.500">
              <Text fontWeight="bold">Profit Potential</Text>
              <Text fontSize="sm" color="gray.500">You could save up to FRw 32,000 by consolidating utility bills.</Text>
            </VStack>
            <VStack align="stretch" p={4} bg={stepBg} borderRadius="lg" borderLeftWidth="4px" borderLeftColor="blue.500">
              <Text fontWeight="bold">Market Opportunity</Text>
              <Text fontSize="sm" color="gray.500">Digital payments increased by 20% in Kigali. Consider MoMo integration.</Text>
            </VStack>
            <VStack align="stretch" p={4} bg={stepBg} borderRadius="lg" borderLeftWidth="4px" borderLeftColor="purple.500">
              <Text fontWeight="bold">Growth Strategy</Text>
              <Text fontSize="sm" color="gray.500">Hire a part-time delivery rider to expand your reach within Rwanda.</Text>
            </VStack>
          </SimpleGrid>
        </Card.Body>
      </Card.Root>
    </VStack>
  );
}


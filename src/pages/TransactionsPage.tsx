import { 
  Box, 
  Button, 
  HStack, 
  Heading, 
  Input, 
  Table, 
  Text, 
  VStack, 
  Badge,
  IconButton,
  Dialog,
  Field,
  Stack,
  Textarea,
  createListCollection,
  SimpleGrid,
  Card,
  Icon,
  Flex
} from "@chakra-ui/react";
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  Filter, 
  Download,
  Receipt
} from "lucide-react";
import { useState, useMemo } from "react";
import { MOCK_TRANSACTIONS, formatCurrency } from "../constants";
import { Transaction, TransactionCategory, TransactionType } from "../types";
import { useColorModeValue } from "../components/ui/color-mode";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Transaction, 'id'>>({
    type: TransactionType.INCOME,
    category: TransactionCategory.SALES,
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    description: "",
  });

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => 
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, search]);

  const handleOpenModal = (tx?: Transaction) => {
    if (tx) {
      setEditingId(tx.id);
      setFormData({
        type: tx.type,
        category: tx.category,
        amount: tx.amount,
        date: tx.date,
        description: tx.description,
      });
    } else {
      setEditingId(null);
      setFormData({
        type: TransactionType.INCOME,
        category: TransactionCategory.SALES,
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        description: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      setTransactions(prev => prev.map(t => t.id === editingId ? { ...formData, id: editingId } : t));
    } else {
      const newTx: Transaction = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      };
      setTransactions(prev => [newTx, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <VStack align="stretch" gap={6}>
      <Flex justify="space-between" align="center" wrap="wrap" gap={4}>
        <Box>
          <Heading size="xl">Transactions</Heading>
          <Text color="gray.500">Manage your business income and expenses.</Text>
        </Box>
        <HStack gap={3}>
          <Button variant="outline" leftIcon={<Download size={18} />}>Export</Button>
          <Button bg="brand.500" color="white" leftIcon={<Plus size={18} />} onClick={() => handleOpenModal()}>
            New Transaction
          </Button>
        </HStack>
      </Flex>

      <Card.Root boxShadow="sm">
        <Card.Body p={0}>
          <Box p={4} borderBottomWidth="1px">
            <HStack gap={4}>
              <Box flex="1" position="relative">
                <Box position="absolute" left={3} top="50%" transform="translateY(-50%)" color="gray.400">
                  <Search size={18} />
                </Box>
                <Input 
                  placeholder="Search and category..." 
                  pl={10} 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Box>
              <Button variant="ghost" leftIcon={<Filter size={18} />}>Filters</Button>
            </HStack>
          </Box>

          <Box overflowX="auto">
            <Table.Root size="md" variant="line">
              <Table.Header>
                <Table.Row bg="gray.50">
                  <Table.ColumnHeader>Date</Table.ColumnHeader>
                  <Table.ColumnHeader>Description</Table.ColumnHeader>
                  <Table.ColumnHeader>Category</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="right">Amount</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="center">Type</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="right">Actions</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {filteredTransactions.map((tx) => (
                  <Table.Row key={tx.id} _hover={{ bg: "gray.50" }}>
                    <Table.Cell whiteSpace="nowrap">{tx.date}</Table.Cell>
                    <Table.Cell>
                      <HStack gap={3}>
                        <Box p={2} bg="gray.100" borderRadius="md" color="gray.600">
                          <Receipt size={16} />
                        </Box>
                        <Text fontWeight="medium">{tx.description}</Text>
                      </HStack>
                    </Table.Cell>
                    <Table.Cell>{tx.category}</Table.Cell>
                    <Table.Cell textAlign="right" fontWeight="bold">
                      {formatCurrency(tx.amount)}
                    </Table.Cell>
                    <Table.Cell textAlign="center">
                      <Badge 
                        colorPalette={tx.type === TransactionType.INCOME ? "green" : "red"} 
                        variant="subtle"
                        borderRadius="full"
                      >
                        {tx.type}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell textAlign="right">
                      <HStack gap={1} justify="flex-end">
                        <IconButton 
                          aria-label="Edit" 
                          variant="ghost" 
                          size="sm" 
                          color="blue.500"
                          onClick={() => handleOpenModal(tx)}
                        >
                          <Edit size={16} />
                        </IconButton>
                        <IconButton 
                          aria-label="Delete" 
                          variant="ghost" 
                          size="sm" 
                          color="red.500"
                          onClick={() => handleDelete(tx.id)}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </HStack>
                    </Table.Cell>
                  </Table.Row>
                ))}
                {filteredTransactions.length === 0 && (
                  <Table.Row>
                    <Table.Cell colSpan={6} textAlign="center" py={10}>
                      <VStack gap={2}>
                        <Box color="gray.300"><Receipt size={48} /></Box>
                        <Text color="gray.500">No transactions found</Text>
                      </VStack>
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Root>
          </Box>
        </Card.Body>
      </Card.Root>

      {/* Transaction Modal (using a fallback since DialogRoot might be complex to boilerplate without snippets) */}
      {isModalOpen && (
        <Box 
          position="fixed" 
          inset={0} 
          bg="black/50" 
          zIndex={1000} 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          p={4}
        >
          <Card.Root maxW="lg" width="full" boxShadow="2xl">
            <Card.Header>
              <Heading size="md">{editingId ? "Edit Transaction" : "New Transaction"}</Heading>
            </Card.Header>
            <Card.Body>
              <Stack gap={4}>
                <SimpleGrid columns={2} gap={4}>
                  <Field.Root>
                    <Field.Label>Type</Field.Label>
                    <Box 
                      as="select" 
                      width="full"
                      px={3}
                      py={2}
                      borderRadius="md"
                      borderWidth="1px"
                      borderColor="gray.200"
                      bg={useColorModeValue("white", "whiteAlpha.50")}
                      value={formData.type}
                      onChange={(e: any) => setFormData({...formData, type: e.target.value as TransactionType})}
                    >
                      <option value={TransactionType.INCOME}>Income</option>
                      <option value={TransactionType.EXPENSE}>Expense</option>
                    </Box>
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Category</Field.Label>
                    <Box 
                      as="select" 
                      width="full"
                      px={3}
                      py={2}
                      borderRadius="md"
                      borderWidth="1px"
                      borderColor="gray.200"
                      bg={useColorModeValue("white", "whiteAlpha.50")}
                      value={formData.category}
                      onChange={(e: any) => setFormData({...formData, category: e.target.value as TransactionCategory})}
                    >
                      <option value={TransactionCategory.SALES}>Sales</option>
                      <option value={TransactionCategory.RENT}>Rent</option>
                      <option value={TransactionCategory.SUPPLIES}>Supplies</option>
                      <option value={TransactionCategory.SALARY}>Salary</option>
                      <option value={TransactionCategory.OTHER}>Other</option>
                    </Box>
                  </Field.Root>
                </SimpleGrid>

                <Field.Root>
                  <Field.Label>Amount (RWF)</Field.Label>
                  <Input 
                    type="number" 
                    placeholder="0" 
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value) || 0})}
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label>Date</Field.Label>
                  <Input 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label>Description</Field.Label>
                  <Textarea 
                    placeholder="What was this for?" 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </Field.Root>
              </Stack>
            </Card.Body>
            <Card.Footer justify="flex-end" gap={3}>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button bg="brand.500" color="white" onClick={handleSave}>
                {editingId ? "Update" : "Create"}
              </Button>
            </Card.Footer>
          </Card.Root>
        </Box>
      )}
    </VStack>
  );
}

import { 
  Box, 
  Flex, 
  VStack, 
  HStack, 
  Text, 
  IconButton, 
  Button, 
  useBreakpointValue,
  Separator,
  Badge,
  Heading
} from "@chakra-ui/react";
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  MessageSquare, 
  Target, 
  BarChart3, 
  LogOut,
  Menu,
  X,
  CreditCard
} from "lucide-react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { User } from "../types";
import { ColorModeButton, useColorModeValue } from "./ui/color-mode";

interface SidebarLayoutProps {
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
  { label: 'AI Coach', icon: MessageSquare, path: '/ai-coach' },
  { label: 'Profit Goals', icon: Target, path: '/profit-goals' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
];

export default function SidebarLayout({ user, onLogout }: SidebarLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useBreakpointValue({ base: true, md: false });

  const bgColor = useColorModeValue("gray.50", "#1a1a1a");
  const sidebarColor = useColorModeValue("white", "#252525");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const navTextColor = useColorModeValue("gray.600", "gray.300");

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <VStack align="stretch" height="full" py={8} px={4} gap={8}>
      <VStack align="flex-start" px={4} gap={0}>
        <HStack justify="space-between" width="full">
          <HStack gap={2}>
            <Box bg="brand.500" p={2} borderRadius="md" color="white">
              <CreditCard size={20} />
            </Box>
            <Heading size="md" color="brand.500" fontWeight="bold">
              FinAI Coach
            </Heading>
          </HStack>
          <ColorModeButton />
        </HStack>
        <Text fontSize="xs" color="gray.500" fontWeight="medium" ml={10}>
          by Cyber Knights
        </Text>
      </VStack>

      <VStack align="stretch" gap={2}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Button
              key={item.path}
              asChild
              variant={isActive ? "solid" : "ghost"}
              bg={isActive ? "brand.500" : "transparent"}
              color={isActive ? "white" : navTextColor}
              justifyContent="flex-start"
              width="full"
              px={4}
              py={6}
              onClick={() => isMobile && setIsMobileMenuOpen(false)}
            >
              <Link to={item.path}>
                <HStack gap={3}>
                  <item.icon size={20} />
                  <Text fontWeight="medium">{item.label}</Text>
                </HStack>
              </Link>
            </Button>
          );
        })}
      </VStack>

      <Box mt="auto" px={2}>
        <Separator mb={4} />
        <VStack align="stretch" gap={4}>
          <Box px={2}>
            <Text fontWeight="bold" fontSize="sm" truncate>
              {user.name}
            </Text>
            <Text fontSize="xs" color="gray.500" truncate>
              {user.email}
            </Text>
          </Box>
          <Button 
            variant="ghost" 
            color="red.500" 
            width="full" 
            justifyContent="flex-start"
            px={4}
            onClick={handleLogout}
            _hover={{ bg: useColorModeValue("red.50", "red.900/20") }}
          >
            <HStack gap={3}>
              <LogOut size={20} />
              <Text>Logout</Text>
            </HStack>
          </Button>
        </VStack>
      </Box>
    </VStack>
  );

  return (
    <Flex height="100vh" bg={bgColor}>
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Box 
          width="280px" 
          height="full" 
          bg={sidebarColor} 
          borderRightWidth="1px"
          borderColor={borderColor}
          position="sticky"
          top={0}
        >
          <SidebarContent />
        </Box>
      )}

      {/* Main Content Area */}
      <Box flex="1" overflowY="auto">
        {/* Mobile Header */}
        {isMobile && (
          <Flex 
            bg={sidebarColor} 
            px={4} 
            py={3} 
            align="center" 
            justify="space-between" 
            borderBottomWidth="1px"
            borderColor={borderColor}
          >
            <HStack gap={2}>
              <Box bg="brand.500" p={1.5} borderRadius="md" color="white">
                <CreditCard size={18} />
              </Box>
              <Text fontWeight="bold" color="brand.500">FinAI</Text>
            </HStack>
            <HStack>
              <ColorModeButton />
              <IconButton 
                aria-label="Open menu" 
                variant="ghost"
                onClick={toggleMobileMenu}
              >
                <Menu />
              </IconButton>
            </HStack>
          </Flex>
        )}

        {/* Mobile Overlay Menu */}
        {isMobile && isMobileMenuOpen && (
          <Box 
            position="fixed" 
            inset={0} 
            zIndex={100} 
            bg={sidebarColor}
            p={0}
          >
            <Flex justify="flex-end" p={4}>
               <IconButton 
                aria-label="Close menu" 
                variant="ghost"
                onClick={toggleMobileMenu}
              >
                <X />
              </IconButton>
            </Flex>
            <SidebarContent />
          </Box>
        )}

        <Box p={{ base: 4, md: 10 }} maxW="1400px" mx="auto">
          <Outlet />
        </Box>
      </Box>
    </Flex>
  );
}


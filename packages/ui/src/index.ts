// Design System INEDIT Université — Campus Moderne
// Composants extraits des catalogues Stitch (uniportail_composants_variants, menu_lateral).

export { Button, type ButtonProps } from "./components/Button";
export { Input, type InputProps } from "./components/Input";
export { Badge, type BadgeProps } from "./components/Badge";
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  HeroCard,
  ActionCard,
  ListCard,
  StatCard,
  ProfileCard,
  AvatarStack,
} from "./components/Cards";
export { Spinner, Skeleton, Alert, EmptyState, Toast } from "./components/Feedback";
export { Modal, Tabs } from "./components/Overlay";
export { DataTable, Pagination, type Column } from "./components/Data";
export {
  Container,
  StandardPage,
  PageHeader,
  Breadcrumb,
  SectionHeading,
  Avatar,
  Logo,
  MaterialIcon,
} from "./components/Page";
export { Sidebar, type SidebarItem } from "./components/Sidebar";
export {
  MenuItem,
  QuickAction,
  ContextMenu,
  ActionList,
  SearchBar,
  FilterBar,
  SidebarExtended,
  BottomNav,
} from "./components/Navigation";
export {
  Tooltip,
  Accordion,
  RadioGroup,
  CheckboxGroup,
  ProgressBar,
  StepProgress,
  MiniChart,
} from "./components/CatalogExtras";
export { Select, Textarea, Checkbox, Toggle, Slider, MultiSelect, DatePicker, FileUpload } from "./components/FormControls";

// Bibliothèques générées (modales, références design)
export * from "./modals";

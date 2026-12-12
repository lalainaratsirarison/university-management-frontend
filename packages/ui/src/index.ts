// Design System INEDIT Université — Campus Moderne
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
  StatCard,
} from "./components/Card";
export { Spinner, Skeleton, Alert, EmptyState, Toast } from "./components/Feedback";
export { Modal, Tabs } from "./components/Overlay";
export { DataTable, Pagination, type Column } from "./components/Data";
export { Sidebar, type SidebarItem } from "./components/Sidebar";
export { Select, Textarea, Checkbox, Toggle, Slider, MultiSelect, DatePicker, FileUpload } from "./components/FormControls";
export {
  Container,
  PageHeader,
  Breadcrumb,
  SectionHeading,
  Avatar,
  Logo,
  MaterialIcon,
} from "./components/Page";

// Bibliothèques générées depuis les templates Stitch triés
export * from "./modals";
// Les références design (catalogues) restent accessibles via `@university/ui/catalog`.

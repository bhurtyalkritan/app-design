// Barrel exports for layout components
export { Container, Stack, Grid, Divider, Spacer, Box } from './Layout';
export type { 
  ContainerProps, 
  StackProps, 
  GridProps, 
  DividerProps, 
  SpacerProps,
  BoxProps 
} from './Layout';

// New layout components
export { Accordion, AccordionItem } from './Accordion';
export type { AccordionProps, AccordionItemData } from './Accordion';
export { Stack as FlexStack, HStack, VStack } from './Stack';
export type { StackProps as FlexStackProps, HStackProps, VStackProps } from './Stack';
export { Container as MaxContainer } from './Container';
export type { ContainerProps as MaxContainerProps } from './Container';
export { Grid as ResponsiveGrid, GridItem } from './Grid';
export type { GridProps as ResponsiveGridProps, GridItemProps } from './Grid';
export { AspectRatio } from './AspectRatio';
export type { AspectRatioProps } from './AspectRatio';

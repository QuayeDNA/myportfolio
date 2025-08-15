import React, { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Heading,
  Text,
  Code,
  Link,
  Panel,
  Container,
  Grid,
  Flex,
  Badge,
  StatusDot,
  ProgressBar,
  Skeleton
} from '../design-system';

export const ComponentShowcase: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white py-12">
      <Container size="2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Heading level={1} className="mb-4 text-white">
            Design System Component Showcase
          </Heading>
          <Text size="lg" className="text-neutral-300">
            Complete demonstration of all components with their variants and states
          </Text>
        </div>

        <div className="space-y-16">
          {/* Typography Section */}
          <section>
            <Card variant="elevated" padding="lg" className="bg-neutral-800/50 border border-neutral-700">
              <CardHeader>
                <Heading level={2} className="text-white">Typography</Heading>
                <Text className="text-neutral-400">Headings, text, code, and links with various styles</Text>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {/* Headings */}
                  <div>
                    <Text weight="semibold" className="mb-4">Headings</Text>
                    <div className="space-y-3">
                      <Heading level={1}>Heading 1 - Main Title</Heading>
                      <Heading level={2}>Heading 2 - Section Title</Heading>
                      <Heading level={3}>Heading 3 - Subsection</Heading>
                      <Heading level={4}>Heading 4 - Component Title</Heading>
                      <Heading level={5}>Heading 5 - Small Title</Heading>
                      <Heading level={6}>Heading 6 - Micro Title</Heading>
                    </div>
                  </div>

                  {/* Text Variants */}
                  <div>
                    <Text weight="semibold" className="mb-4">Text Sizes & Colors</Text>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Text size="xs">Extra small text (12px)</Text>
                        <Text size="sm">Small text (14px)</Text>
                        <Text size="md">Medium text (16px)</Text>
                        <Text size="lg">Large text (18px)</Text>
                        <Text size="xl">Extra large text (20px)</Text>
                      </div>
                      <div>
                        <Text color="primary">Primary text color</Text>
                        <Text color="secondary">Secondary text color</Text>
                        <Text color="muted">Muted text color</Text>
                        <Text color="success">Success text color</Text>
                        <Text color="warning">Warning text color</Text>
                        <Text color="error">Error text color</Text>
                      </div>
                    </div>
                  </div>

                  {/* Code & Links */}
                  <div>
                    <Text weight="semibold" className="mb-4">Code & Links</Text>
                    <div className="space-y-3">
                      <div>
                        <Text>Inline code: <Code inline>const greeting = "Hello World";</Code></Text>
                      </div>
                      <Code>
{`// Block code example
function calculateSum(a, b) {
  return a + b;
}

const result = calculateSum(5, 3);
console.log(result); // Output: 8`}
                      </Code>
                      <div className="flex gap-4">
                        <Link href="#" external>External Link</Link>
                        <Link href="#">Internal Link</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Buttons Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Buttons</Heading>
                <Text color="muted">All button variants, sizes, and states</Text>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {/* Button Variants */}
                  <div>
                    <Text weight="semibold" className="mb-4">Button Variants</Text>
                    <Flex gap="md" wrap>
                      <Button variant="primary">Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="danger">Danger</Button>
                    </Flex>
                  </div>

                  {/* Button Sizes */}
                  <div>
                    <Text weight="semibold" className="mb-4">Button Sizes</Text>
                    <Flex gap="md" align="center" wrap>
                      <Button size="xs">Extra Small</Button>
                      <Button size="sm">Small</Button>
                      <Button size="md">Medium</Button>
                      <Button size="lg">Large</Button>
                      <Button size="xl">Extra Large</Button>
                    </Flex>
                  </div>

                  {/* Button States */}
                  <div>
                    <Text weight="semibold" className="mb-4">Button States</Text>
                    <Flex gap="md" wrap>
                      <Button>Normal</Button>
                      <Button loading={loading}>
                        {loading ? 'Loading...' : 'Click to Load'}
                      </Button>
                      <Button disabled>Disabled</Button>
                      <Button variant="primary" onClick={handleLoadingDemo}>
                        Trigger Loading Demo
                      </Button>
                    </Flex>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Cards Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Cards</Heading>
                <Text color="muted">Card variants with different padding and styles</Text>
              </CardHeader>
              <CardContent>
                <Grid cols={2} gap="lg">
                  <Card variant="default" padding="md">
                    <CardHeader>
                      <Heading level={4}>Default Card</Heading>
                    </CardHeader>
                    <CardContent>
                      <Text>Standard card with default styling and medium padding.</Text>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" variant="outline">Action</Button>
                    </CardFooter>
                  </Card>

                  <Card variant="elevated" padding="lg">
                    <CardHeader>
                      <Heading level={4}>Elevated Card</Heading>
                    </CardHeader>
                    <CardContent>
                      <Text>Card with shadow elevation and large padding for emphasis.</Text>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" variant="primary">Primary Action</Button>
                    </CardFooter>
                  </Card>

                  <Card variant="outlined" padding="md">
                    <CardHeader>
                      <Heading level={4}>Outlined Card</Heading>
                    </CardHeader>
                    <CardContent>
                      <Text>Card with prominent border and transparent background.</Text>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" variant="ghost">Ghost Action</Button>
                    </CardFooter>
                  </Card>

                  <Card variant="filled" padding="xl">
                    <CardHeader>
                      <Heading level={4}>Filled Card</Heading>
                    </CardHeader>
                    <CardContent>
                      <Text>Card with filled background and extra large padding.</Text>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" variant="secondary">Secondary</Button>
                    </CardFooter>
                  </Card>
                </Grid>
              </CardContent>
            </Card>
          </section>

          {/* Panels Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Panels</Heading>
                <Text color="muted">Layout panels with different visual effects</Text>
              </CardHeader>
              <CardContent>
                <Grid cols={2} gap="lg">
                  <Panel variant="default" padding="lg">
                    <Heading level={4} className="mb-3">Default Panel</Heading>
                    <Text>Standard panel with subtle background and border.</Text>
                  </Panel>

                  <Panel variant="glass" padding="lg">
                    <Heading level={4} className="mb-3">Glass Panel</Heading>
                    <Text>Glassmorphism effect with backdrop blur and transparency.</Text>
                  </Panel>

                  <Panel variant="solid" padding="lg">
                    <Heading level={4} className="mb-3">Solid Panel</Heading>
                    <Text>Solid background panel for high contrast content.</Text>
                  </Panel>

                  <Panel variant="gradient" padding="lg">
                    <Heading level={4} className="mb-3">Gradient Panel</Heading>
                    <Text>Panel with subtle gradient background effect.</Text>
                  </Panel>
                </Grid>
              </CardContent>
            </Card>
          </section>

          {/* Indicators Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Indicators</Heading>
                <Text color="muted">Badges, status dots, progress bars, and skeletons</Text>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {/* Badges */}
                  <div>
                    <Text weight="semibold" className="mb-4">Badges</Text>
                    <div className="space-y-3">
                      <Flex gap="md" wrap>
                        <Badge variant="default">Default</Badge>
                        <Badge variant="primary">Primary</Badge>
                        <Badge variant="secondary">Secondary</Badge>
                        <Badge variant="success">Success</Badge>
                        <Badge variant="warning">Warning</Badge>
                        <Badge variant="error">Error</Badge>
                        <Badge variant="info">Info</Badge>
                      </Flex>
                      <Flex gap="md" align="center" wrap>
                        <Badge size="sm">Small</Badge>
                        <Badge size="md">Medium</Badge>
                        <Badge size="lg">Large</Badge>
                      </Flex>
                    </div>
                  </div>

                  {/* Status Dots */}
                  <div>
                    <Text weight="semibold" className="mb-4">Status Dots</Text>
                    <Flex gap="lg" align="center">
                      <Flex align="center" gap="sm">
                        <StatusDot status="online" />
                        <Text size="sm">Online</Text>
                      </Flex>
                      <Flex align="center" gap="sm">
                        <StatusDot status="offline" />
                        <Text size="sm">Offline</Text>
                      </Flex>
                      <Flex align="center" gap="sm">
                        <StatusDot status="busy" />
                        <Text size="sm">Busy</Text>
                      </Flex>
                      <Flex align="center" gap="sm">
                        <StatusDot status="away" />
                        <Text size="sm">Away</Text>
                      </Flex>
                      <Flex align="center" gap="sm">
                        <StatusDot status="idle" />
                        <Text size="sm">Idle</Text>
                      </Flex>
                    </Flex>
                  </div>

                  {/* Progress Bars */}
                  <div>
                    <Text weight="semibold" className="mb-4">Progress Bars</Text>
                    <div className="space-y-4">
                      <ProgressBar value={25} showLabel />
                      <ProgressBar value={50} variant="success" />
                      <ProgressBar value={75} variant="warning" size="lg" />
                      <ProgressBar value={90} variant="error" showLabel />
                    </div>
                  </div>

                  {/* Skeletons */}
                  <div>
                    <Text weight="semibold" className="mb-4">Loading Skeletons</Text>
                    <div className="space-y-3">
                      <Skeleton variant="text" className="w-3/4" />
                      <Skeleton variant="text" className="w-1/2" />
                      <div className="flex items-center gap-4">
                        <Skeleton variant="circular" width={40} height={40} />
                        <div className="flex-1 space-y-2">
                          <Skeleton variant="text" className="w-1/3" />
                          <Skeleton variant="text" className="w-1/2" />
                        </div>
                      </div>
                      <Skeleton variant="rectangular" height={120} className="w-full" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Layout Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Layout Components</Heading>
                <Text color="muted">Grid and flex layouts with different configurations</Text>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {/* Grid Examples */}
                  <div>
                    <Text weight="semibold" className="mb-4">Grid Layouts</Text>
                    <div className="space-y-6">
                      <div>
                        <Text size="sm" color="muted" className="mb-2">3 Column Grid</Text>
                        <Grid cols={3} gap="md">
                          <div className="bg-primary-100 p-4 rounded">Item 1</div>
                          <div className="bg-primary-100 p-4 rounded">Item 2</div>
                          <div className="bg-primary-100 p-4 rounded">Item 3</div>
                        </Grid>
                      </div>
                      <div>
                        <Text size="sm" color="muted" className="mb-2">4 Column Grid with Large Gap</Text>
                        <Grid cols={4} gap="lg">
                          <div className="bg-secondary-100 p-3 rounded">A</div>
                          <div className="bg-secondary-100 p-3 rounded">B</div>
                          <div className="bg-secondary-100 p-3 rounded">C</div>
                          <div className="bg-secondary-100 p-3 rounded">D</div>
                        </Grid>
                      </div>
                    </div>
                  </div>

                  {/* Flex Examples */}
                  <div>
                    <Text weight="semibold" className="mb-4">Flex Layouts</Text>
                    <div className="space-y-6">
                      <div>
                        <Text size="sm" color="muted" className="mb-2">Horizontal Flex with Space Between</Text>
                        <Flex justify="between" align="center" className="bg-neutral-50 p-4 rounded">
                          <div className="bg-success-100 px-4 py-2 rounded">Left</div>
                          <div className="bg-success-100 px-4 py-2 rounded">Center</div>
                          <div className="bg-success-100 px-4 py-2 rounded">Right</div>
                        </Flex>
                      </div>
                      <div>
                        <Text size="sm" color="muted" className="mb-2">Vertical Flex with Gap</Text>
                        <Flex direction="col" gap="md" className="bg-neutral-50 p-4 rounded">
                          <div className="bg-warning-100 p-3 rounded">First</div>
                          <div className="bg-warning-100 p-3 rounded">Second</div>
                          <div className="bg-warning-100 p-3 rounded">Third</div>
                        </Flex>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Interactive Demo Section */}
          <section>
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <Heading level={2}>Interactive Demo</Heading>
                <Text color="muted">Test interactions and combined component usage</Text>
              </CardHeader>
              <CardContent>
                <Panel variant="glass" padding="xl">
                  <Flex direction="col" gap="lg" align="center">
                    <Heading level={3}>Component Interaction Demo</Heading>
                    <Flex gap="md" align="center" wrap>
                      <Badge variant="primary">Status: Active</Badge>
                      <StatusDot status="online" />
                      <Text size="sm" color="success">All systems operational</Text>
                    </Flex>
                    <ProgressBar value={85} variant="success" showLabel className="w-full max-w-md" />
                    <Flex gap="md" wrap>
                      <Button variant="primary" onClick={handleLoadingDemo}>
                        Test Loading State
                      </Button>
                      <Button variant="outline">
                        Secondary Action
                      </Button>
                    </Flex>
                  </Flex>
                </Panel>
              </CardContent>
            </Card>
          </section>
        </div>
      </Container>
    </div>
  );
};

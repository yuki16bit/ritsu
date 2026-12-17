import {
  Center,
  Flex,
  Group,
  Paper,
  Switch,
  Text,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core'
import { Route, Routes } from 'react-router'

function HomePage() {
  const colorScheme = useComputedColorScheme('light')
  const { setColorScheme } = useMantineColorScheme()

  return (
    <Center component="main" mih="100svh" p="md">
      <Paper
        withBorder
        radius="lg"
        p={{ base: 'lg', sm: 'xl' }}
        w="100%"
        maw={560}
      >
        <Flex
          direction={{ base: 'column', sm: 'row' }}
          align={{ base: 'flex-start', sm: 'center' }}
          justify="space-between"
          gap="xl"
        >
          <Group gap="sm" align="baseline">
            <Title order={1} lang="en">
              Ritsu
            </Title>
            <Text size="xl" fw={600}>
              律
            </Text>
          </Group>
          <Switch
            label="深色模式"
            checked={colorScheme === 'dark'}
            onChange={(event) =>
              setColorScheme(event.currentTarget.checked ? 'dark' : 'light')
            }
          />
        </Flex>
      </Paper>
    </Center>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}

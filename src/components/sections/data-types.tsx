import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Hand,
  Eye,
  GitBranch,
  Home,
  Wrench,
  Blocks,
  Mic,
  Scan,
  LucideProps,
} from 'lucide-react';

const dataTypes = [
  {
    icon: Hand,
    title: 'Hands-only Manipulation',
    description: 'Close-up videos focusing on hand movements and object interactions.',
  },
  {
    icon: Eye,
    title: 'Egocentric (POV)',
    description: 'First-person view recordings to capture tasks from a human perspective.',
  },
  {
    icon: GitBranch,
    title: 'Multi-angle Demonstrations',
    description: 'Synchronized videos from multiple angles for comprehensive task understanding.',
  },
  {
    icon: Home,
    title: 'Household & Kitchen',
    description: 'Common tasks like cooking, cleaning, and organizing in home environments.',
  },
  {
    icon: Wrench,
    title: 'Industrial & Tool-usage',
    description: 'Actions involving tools and machinery in workshop or industrial settings.',
  },
  {
    icon: Blocks,
    title: 'Object Interaction',
    description: 'Focused datasets showing interactions with a wide variety of objects.',
  },
  {
    icon: Mic,
    title: 'Vision + Narration (VLA)',
    description: 'Videos paired with spoken descriptions of the actions being performed.',
  },
  {
    icon: Scan,
    title: 'Scene Context Videos',
    description: 'Recordings that capture the full room layout and environmental context.',
  },
];

function DataTypeIcon({ icon: Icon, ...props }: LucideProps & { icon: React.ElementType }) {
    return <Icon className="h-8 w-8 text-accent" {...props} />;
}

export function DataTypes() {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
        💡 What Type of Data Do You Need?
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
        We provide a wide range of data types, or you can request fully custom
        data tailored to your model.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dataTypes.map((type) => (
          <Card key={type.title} className="text-left hover:shadow-lg transition-shadow">
            <CardHeader>
              <DataTypeIcon icon={type.icon} />
              <CardTitle className="mt-4">{type.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{type.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

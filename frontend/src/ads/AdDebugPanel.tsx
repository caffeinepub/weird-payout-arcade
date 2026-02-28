import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { getAdCategories } from './adLibrary';
import AdSlot from './AdSlot';

export default function AdDebugPanel() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const categories = getAdCategories();

  return (
    <Card className="border-2 border-destructive/50">
      <CardHeader>
        <CardTitle className="text-destructive">Ad Debug Panel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Filter by Category</Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Preview</Label>
          <AdSlot placement="menu-banner" category={selectedCategory === 'all' ? undefined : selectedCategory} />
        </div>
      </CardContent>
    </Card>
  );
}

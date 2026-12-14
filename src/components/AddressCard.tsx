import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type { UserOption } from './TypeAhead';

export default function AddressCard({
  label,
  address: { street, suite, zipcode },
}: UserOption) {
  return (
    <Card variant="outlined" sx={{ width: 300 }}>
      {/* <address> is italic by default in browsers */}
      <CardContent component="address" sx={{ fontStyle: 'normal' }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {label}
        </Typography>
        <Typography variant="body2">{street}</Typography>
        <Typography variant="body2">{suite}</Typography>
        <Typography variant="body2">{zipcode}</Typography>
      </CardContent>
    </Card>
  );
}

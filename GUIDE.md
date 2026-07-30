# Customer Segmentation AI - User Guide

## Quick Start

1. **Open the Application**
   - Navigate to `http://localhost:3000`
   - See the beautiful hero section with application overview

2. **Prepare Your Data**
   - Export your customer data as CSV
   - Ensure headers are in the first row
   - Include at least 10-15 rows of customer data

3. **Upload File**
   - Drag and drop your CSV file into the upload area
   - Or click the upload area to browse your computer
   - Wait for the file to load (shows filename and size)

4. **Run Analysis**
   - Click the blue "Predict Segments" button
   - Watch the animated loading indicator
   - Results appear automatically (2-3 seconds)

5. **Explore Results**
   - View statistics cards at the top
   - See segment distribution chart
   - Browse detailed predictions in the table
   - Download results as CSV

## Understanding Your Data

### Supported CSV Format

```csv
CustomerID,Age,Income,PurchaseFrequency,AverageOrderValue,LastPurchase,LoyaltyMonths
C001,45,75000,12,250,30,24
C002,28,45000,8,120,45,12
```

### Recommended Data Fields

**Customer Identifiers:**
- CustomerID: Unique identifier for each customer
- Email or PhoneNumber: Contact information

**Demographic:**
- Age: Customer age in years
- Location: City or region
- Segment (optional): Current segment if known

**Behavioral:**
- PurchaseFrequency: Purchases per year or month
- AverageOrderValue: Average spending per purchase
- LastPurchase: Days since last purchase
- TotalSpent: Lifetime customer value
- ProductCount: Number of products purchased

**Engagement:**
- LoyaltyMonths: How long they've been a customer
- WebsiteVisits: Recent website activity
- EmailOpens: Email engagement rate
- CustomerServiceInteractions: Support tickets

**Transactional:**
- OrderCount: Total number of orders
- ReturnRate: Percentage of returns
- DiscountUsage: Frequency of using discounts

## Results Interpretation

### Statistics Cards

**Total Customers**
- Shows the number of records analyzed
- Larger datasets provide more reliable segments

**Segments Found**
- Number of distinct customer groups identified
- Typically 3-5 segments for most datasets
- More complex data may reveal more segments

**Avg Confidence**
- Average prediction confidence (0-100%)
- Higher values indicate more reliable segments
- Above 75% is considered high confidence

**Processing Time**
- How long analysis took
- Larger datasets take longer
- Typical range: 0.5-3 seconds

### Segment Distribution

Shows how customers are distributed across identified segments:

**High-Value Loyalists**
- Long-term customers (12+ months)
- High spending and frequency
- Action: Premium service, loyalty rewards

**Growth Potential**
- Mid-tier engagement
- Recent growth in purchases
- Action: Targeted upselling campaigns

**At-Risk Customers**
- Declining engagement
- Long time since last purchase
- Action: Re-engagement campaigns, special offers

**New Opportunities**
- Recently acquired customers
- Emerging behavior patterns
- Action: Onboarding, product discovery

### Results Table

Each row shows:
- **CustomerID**: Unique identifier
- **Original Data**: All uploaded customer fields
- **Predicted_Segment**: Assigned segment (color-coded)
- **Confidence**: Prediction confidence percentage

#### Color-Coded Segments

- **Blue**: High-Value Loyalists
- **Purple**: Growth Potential
- **Indigo**: At-Risk Customers
- **Cyan**: New Opportunities

### Pagination

- Shows 10 records per page
- Navigate using page numbers or arrows
- Displays record range (e.g., "Showing 1 to 10 of 47")

## Common Workflows

### Workflow 1: Initial Customer Analysis

1. Export all customers from database
2. Keep only key metrics (ID, age, spending, recency)
3. Upload the CSV
4. Review segment distribution
5. Download predictions
6. Compare with manual segmentation

### Workflow 2: Campaign Planning

1. Upload recent customer data
2. Filter for specific segment
3. Note the confidence scores
4. Download high-confidence results
5. Use for targeted campaigns

### Workflow 3: Churn Prevention

1. Include "LastPurchase" field
2. Run segmentation
3. Focus on "At-Risk Customers" segment
4. Create retention campaigns
5. Re-upload after 30 days to track improvements

### Workflow 4: Growth Targeting

1. Include growth metrics (order count trend, new products tried)
2. Run segmentation
3. Identify "Growth Potential" customers
4. Create upsell campaigns
5. Monitor conversion rates

## Troubleshooting

### CSV Upload Issues

**Problem**: File won't upload
- Solution: Ensure file ends with `.csv` extension
- Solution: Check file isn't corrupted in Excel before saving

**Problem**: No data appears after upload
- Solution: Verify CSV has at least one header row and one data row
- Solution: Check for special characters that might break parsing

**Problem**: Columns are missing from results
- Solution: Verify all column names in first row have no extra spaces
- Solution: Check for leading/trailing spaces in headers

### Results Issues

**Problem**: Confidence scores are very low (< 50%)
- Solution: Add more distinguishing features to CSV
- Solution: Ensure data quality (no missing values)
- Solution: Verify numeric fields are actually numbers, not text

**Problem**: All customers in same segment
- Solution: Add more behavioral data
- Solution: Increase dataset size to at least 50 customers
- Solution: Include fields with more variation

**Problem**: Downloaded CSV looks wrong
- Solution: If values contain commas, they're automatically quoted
- Solution: Use a proper CSV reader, not simple text editor

## Tips for Best Results

### Data Quality

✓ **Do:**
- Include 50+ customers for reliable segments
- Use consistent data types (ages as numbers, not text)
- Remove test/duplicate records
- Include mix of new and old customers
- Capture behavioral data (purchases, engagement)

✗ **Don't:**
- Use incomplete data with many blanks
- Mix different units (ages in months vs years)
- Include extremely old data (>5 years)
- Use sensitive personally identifiable information
- Upload files larger than 10MB

### Feature Selection

**Most Impactful Features:**
1. Purchase frequency
2. Average order value
3. Recency (days since last purchase)
4. Customer lifetime value
5. Product diversity

**Good to Include:**
- Time as customer (tenure)
- Return/complaint rate
- Engagement metrics
- Category preferences

**Less Important:**
- First names (non-predictive)
- Email addresses (already tracked)
- Registration date without purchase behavior

### Data Size

| Dataset Size | Recommended | Typical Results |
|---|---|---|
| < 30 customers | Consider more data | Unreliable |
| 30-100 customers | Minimum | 3-4 segments |
| 100-500 customers | Ideal | 4-5 segments |
| 500+ customers | Excellent | 5+ segments, high confidence |

## Exporting and Using Results

### CSV Export Structure

Downloaded file includes:
- All original columns
- `Predicted_Segment`: Customer segment assignment
- `Confidence`: Prediction confidence (0-100)

### Next Steps After Export

1. **Import to CRM**
   - Add segment field to customer records
   - Use for filtering and targeting

2. **Create Campaigns**
   - Filter by segment
   - Create segment-specific messaging
   - Track segment-specific conversion rates

3. **Set Alerts**
   - Monitor for customers moving between segments
   - Alert when high-value customers become at-risk
   - Track growth potential conversions

4. **A/B Testing**
   - Test different messaging by segment
   - Measure which segments respond best
   - Optimize future campaigns

5. **Reporting**
   - Create segment distribution charts
   - Track segment stability over time
   - Report on segment performance metrics

## Advanced Features

### Re-running Analysis

1. Click "New Analysis" button
2. Upload a different CSV
3. Compare results with previous analysis
4. Track segment changes over time

### Comparing Results

After multiple analyses:
1. Download each result as CSV
2. Compare customer segment assignments
3. Identify customers changing segments
4. Investigate what changed (behavior, time passed)

### Validation

To validate segment quality:
1. Export results with confidence > 80%
2. Manually review 20-30 customers
3. Verify segment assignments make sense
4. Check if segments align with business intuition

## Performance Expectations

### Processing Times

| Dataset Size | Typical Time |
|---|---|
| 10 customers | 0.5 seconds |
| 50 customers | 1.0 second |
| 100 customers | 1.5 seconds |
| 500 customers | 2.5 seconds |
| 1000+ customers | 3+ seconds |

### File Size Limits

- Maximum: 10MB CSV files
- Typical: Most customer databases under 5MB
- Performance: No noticeable slowdown below 1MB

### Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- Minimum 4GB RAM recommended
- Works on mobile (responsive design)

## Best Practices

### Before Analysis

- ✓ Remove test/duplicate records
- ✓ Handle missing values appropriately
- ✓ Ensure numeric fields are consistent
- ✓ Include at least 3-5 behavioral metrics
- ✓ Verify file format before upload

### During Analysis

- ✓ Check results make business sense
- ✓ Review confidence scores
- ✓ Note any surprising segments
- ✓ Look for actionable patterns

### After Analysis

- ✓ Export results immediately
- ✓ Share findings with team
- ✓ Create segment-specific strategies
- ✓ Plan follow-up analysis
- ✓ Re-run quarterly to track changes

## Support

### Common Questions

**Q: Can I upload multiple files?**
A: No, but you can run analysis sequentially and compare results.

**Q: Are my files stored?**
A: No, all processing happens in-browser. Files aren't stored.

**Q: Can I modify results?**
A: No, but you can adjust source data and re-run analysis.

**Q: How often should I run segmentation?**
A: Monthly for fast-growing businesses, quarterly for stable ones.

**Q: What if I have different columns?**
A: Any CSV format works - the more behavioral data, the better.

### Technical Issues

- Clear browser cache if styling looks wrong
- Use desktop browser for best experience
- Ensure JavaScript is enabled
- Check internet connection is stable

---

**Last Updated**: 2026
**Application Version**: 1.0.0

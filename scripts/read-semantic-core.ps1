Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = Split-Path -Parent $PSScriptRoot
$file = Join-Path $root 'fergoti_clusters_with_blog.xlsx'
$zip = [IO.Compression.ZipFile]::OpenRead($file)
$entry = $zip.GetEntry('xl/worksheets/sheet1.xml')
$reader = [IO.StreamReader]::new($entry.Open())
[xml]$xml = $reader.ReadToEnd()
$reader.Dispose()
$rows = $xml.SelectNodes('//*[local-name()="row"]')
$result = @()
foreach ($row in $rows) {
  $values = @()
  foreach ($cell in $row.SelectNodes('./*[local-name()="c"]')) {
    $text = $cell.SelectSingleNode('./*[local-name()="is"]/*[local-name()="t"]')
    $value = $cell.SelectSingleNode('./*[local-name()="v"]')
    $values += if ($text) { $text.InnerText } elseif ($value) { $value.InnerText } else { '' }
  }
  if ($values.Count -ge 7 -and $values[0] -ne 'page') {
    $result += [pscustomobject]@{
      page = $values[0]; mainKeyword = $values[1]; cluster = $values[2]; keyword = $values[3]; volume = $values[4]; title = $values[5]; h1 = $values[6]
    }
  }
}
$zip.Dispose()
$result | ConvertTo-Json -Compress


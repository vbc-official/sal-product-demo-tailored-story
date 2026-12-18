<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-product-demo-tailored-story.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-product-demo-tailored-story'
)

$ErrorActionPreference = 'Stop'
$SkillId = '354'
$SkillSlug = 'sal-product-demo-tailored-story'
$RepoUrl = 'https://github.com/vbc-official/sal-product-demo-tailored-story.git'

$RequiredInputs = @(
    @{ Field = 'Discovery Notes & Pain Map'; Detail = 'Top 3 buyer pains, quantified metrics, and persona roles attending the demo.' },
    @{ Field = 'Configured Demo Environment'; Detail = 'Clean sandbox populated with realistic industry data matching the prospect''s use case.' },
    @{ Field = 'Storyline & Screen Sequence'; Detail = 'Ordered list of 3-4 vignettes mapped directly to each stakeholder''s goal.' },
    @{ Field = 'Technical & Security Backup'; Detail = 'Architecture slides or sandbox fallbacks for deep technical questions.' }
)
$Checklist = @(
    'Buyer-specific demo agenda mapping each stakeholder to a workflow vignette.',
    'Pre-flight verified sandbox environment with industry-relevant sample data.',
    'Post-demo recap email with confirmed fit areas, open questions, and scheduled next step.',
    'Updated CRM record reflecting technical validation status and newly surfaced criteria.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Delivering Outcome-Focused Product Demos Instead of Feature Tours'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
